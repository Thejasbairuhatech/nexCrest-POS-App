import { useState, useEffect } from 'react'
import { getOrders } from '../services/api'

const TABS = ['All', 'Onhold', 'Paid']

function ViewOrdersModal({ show, onClose }) {
    const [orders, setOrders] = useState([])
    const [activeTab, setActiveTab] = useState('All')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (show) fetchOrders()
    }, [show])

    const fetchOrders = async () => {
        setLoading(true)
        try {
            const res = await getOrders()
            setOrders(res.data.data || [])
        } catch (err) {
            console.log('Error fetching orders', err)
        } finally {
            setLoading(false)
        }
    }

    if (!show) return null

    const formatDate = (dateStr) => new Date(dateStr).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    })

    const filteredOrders = orders.filter(order => {
        if (search) return order._id.toLowerCase().includes(search.toLowerCase())
        return true
    })

    const getPaymentBadgeColor = (method) => {
        const colors = {
            Cash: '#28C76F', Card: '#00CFE8', Points: '#FF9F43',
            Deposit: '#FF9F43', Cheque: '#00CFE8', 'Gift Card': '#7367F0',
            Scan: '#00CFE8', 'Pay Later': '#EA5455', External: '#7367F0',
            'Split Bill': '#7367F0', UPI: '#00CFE8'
        }
        return colors[method] || '#888'
    }

    const handlePrintOrder = (order) => {
        const invoiceNo = 'INV-' + order._id.slice(-6).toUpperCase()
        const saleNo = Math.floor(10 + Math.random() * 90)
        const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        })

        const itemRows = order.items.map((item, i) => `
            <tr>
                <td>${i + 1}</td>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `).join('')

        const barLines = Array.from({ length: 30 }).map((_, i) =>
            `<div style="background:#333;height:100%;width:${i % 3 === 0 ? '3px' : '1.5px'};border-radius:1px;"></div>`
        ).join('')

        const printWindow = window.open('', '_blank', 'width=560,height=800')

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Receipt - ${invoiceNo}</title>
                <style>
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body { font-family: 'Courier New', monospace; font-size: 12px; color: #333; background: #F5F7FA; }
                    .preview-bar { position: fixed; top: 0; left: 0; right: 0; background: #1B2850; padding: 12px 24px; display: flex; align-items: center; justify-content: space-between; z-index: 100; }
                    .preview-bar-title { color: white; font-family: Arial,sans-serif; font-size: 14px; font-weight: 700; }
                    .btn-print { background: #FF9F43; color: white; border: none; padding: 9px 24px; border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer; font-family: Arial,sans-serif; }
                    .btn-print:hover { background: #e8892d; }
                    .receipt-wrap { max-width: 420px; margin: 72px auto 40px; background: white; border-radius: 12px; box-shadow: 0 4px 24px rgba(0,0,0,0.10); padding: 28px 24px; }
                    .center { text-align: center; }
                    .logo { width: 52px; height: 52px; background: #FF9F43; border-radius: 50%; line-height: 52px; text-align: center; color: white; font-size: 24px; font-weight: 800; margin: 0 auto 8px; }
                    .company { font-family: Arial,sans-serif; font-size: 18px; font-weight: 800; color: #1B2850; margin-bottom: 2px; }
                    .sub { font-size: 11px; color: #888; }
                    .contact { font-size: 11px; color: #555; margin: 6px 0 10px; }
                    .divider { border: none; border-top: 1px dashed #CCC; margin: 10px 0; }
                    .tax-title { font-family: Arial,sans-serif; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #1B2850; margin: 6px 0; }
                    .detail-row { display: flex; justify-content: space-between; font-size: 12px; padding: 3px 0; }
                    .detail-row span:first-child { color: #888; min-width: 90px; }
                    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                    th { border-bottom: 1px solid #333; padding: 6px 4px; font-size: 11px; text-align: left; font-weight: 700; }
                    td { padding: 5px 4px; border-bottom: 1px solid #EEE; font-size: 11px; }
                    .s-row { display: flex; justify-content: space-between; font-size: 12px; padding: 4px 0; color: #444; }
                    .total-row { display: flex; justify-content: space-between; font-family: Arial,sans-serif; font-size: 15px; font-weight: 800; color: #1B2850; padding: 8px 0 2px; }
                    .vat { font-size: 10px; color: #aaa; text-align: center; margin: 8px 0; line-height: 1.5; }
                    .barcode-wrap { display: flex; flex-direction: column; align-items: center; margin: 12px 0; }
                    .bars { display: flex; align-items: flex-end; gap: 2px; height: 40px; }
                    .sale-no { font-size: 11px; color: #666; margin-top: 4px; letter-spacing: 1px; }
                    .thankyou { text-align: center; font-size: 11.5px; font-weight: 600; color: #555; margin: 12px 0 4px; line-height: 1.6; }
                    @media print {
                        body { background: white; }
                        .preview-bar { display: none; }
                        .receipt-wrap { margin: 0; box-shadow: none; border-radius: 0; padding: 20px; }
                    }
                </style>
            </head>
            <body>
                <div class="preview-bar">
                    <span class="preview-bar-title">🧾 Receipt Preview — ${invoiceNo}</span>
                    <button class="btn-print" onclick="window.print()">Print Receipt</button>
                </div>

                <div class="receipt-wrap">
                    <div class="center">
                        <div class="logo">N</div>
                        <div class="company">Nexcrest POS</div>
                        <div class="sub">Your Trusted Shopping Partner</div>
                        <div class="contact">📞 +1 (800) 123-4567 &nbsp;|&nbsp; ✉ info@nexcrest.com</div>
                        <hr class="divider" />
                        <div class="tax-title">Tax Invoice</div>
                        <hr class="divider" />
                    </div>

                    <div class="detail-row"><span>Name</span><span>: Walk in Customer</span></div>
                    <div class="detail-row"><span>Customer Id</span><span>: CUST-001</span></div>
                    <div class="detail-row"><span>Invoice No</span><span>: ${invoiceNo}</span></div>
                    <div class="detail-row"><span>Date</span><span>: ${dateStr}</span></div>
                    <div class="detail-row"><span>Payment</span><span>: ${order.paymentMethod}</span></div>

                    <hr class="divider" />

                    <table>
                        <thead>
                            <tr><th>#</th><th>Item</th><th>Price</th><th>Qty</th><th>Total</th></tr>
                        </thead>
                        <tbody>${itemRows}</tbody>
                    </table>

                    <hr class="divider" />

                    <div class="s-row"><span>Sub Total</span><span>$${order.subtotal.toFixed(2)}</span></div>
                    <div class="s-row"><span>Discount</span><span>- $${(order.discount || 0).toFixed(2)}</span></div>
                    <div class="s-row"><span>Shipping</span><span>$0.00</span></div>
                    <div class="s-row"><span>Tax (10%)</span><span>$${order.tax.toFixed(2)}</span></div>
                    <div class="s-row"><span>Total Bill</span><span>$${order.total.toFixed(2)}</span></div>
                    <div class="s-row"><span>Due</span><span>$0.00</span></div>

                    <hr class="divider" />

                    <div class="total-row"><span>Total Payable</span><span>$${order.total.toFixed(2)}</span></div>

                    <hr class="divider" />

                    <p class="vat">* All prices are inclusive of VAT. This invoice is computer generated and does not require a signature.</p>

                    <div class="barcode-wrap">
                        <div class="bars">${barLines}</div>
                        <div class="sale-no">Sale ${saleNo}</div>
                    </div>

                    <p class="thankyou">Thank You For Shopping With Us. Please Come Again</p>
                </div>
            </body>
            </html>
        `)

        printWindow.document.close()
        printWindow.focus()
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="orders-modal-box" onClick={e => e.stopPropagation()}>

                {/* Header */}
                <div className="orders-modal-header">
                    <h6 className="orders-modal-title">Orders</h6>
                    <div className="d-flex align-items-center gap-2">
                        <span className="orders-total-badge">{orders.length} orders</span>
                        <button className="btn-close-orders" onClick={onClose}>✕</button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="orders-tabs">
                    {TABS.map(tab => (
                        <button
                            key={tab}
                            className={`orders-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                            {tab === 'All' && <span className="tab-count">{orders.length}</span>}
                            {tab === 'Paid' && <span className="tab-count">{orders.length}</span>}
                            {tab === 'Onhold' && <span className="tab-count">0</span>}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="orders-search-wrap">
                    <span className="orders-search-icon">🔍</span>
                    <input
                        type="text"
                        className="orders-search-input"
                        placeholder="Search by order ID..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                        <button
                            className="orders-search-clear"
                            onClick={() => setSearch('')}
                        >✕</button>
                    )}
                </div>

                {/* Order Cards */}
                <div className="orders-list">
                    {loading ? (
                        <div className="orders-loading">
                            <div className="spinner-border" style={{ color: '#FF9F43' }} role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p style={{ marginTop: 10, color: '#aaa', fontSize: 13 }}>Loading orders...</p>
                        </div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="orders-empty">
                            <span style={{ fontSize: '42px' }}>📋</span>
                            <p>No orders found</p>
                            {search && <small>Try a different search term</small>}
                        </div>
                    ) : (
                        filteredOrders.map(order => (
                            <div className="order-card" key={order._id}>
                                <div className="order-card-top">
                                    <span className="order-card-id">#{order._id.slice(-6).toUpperCase()}</span>
                                    <span className="order-card-date">{formatDate(order.createdAt)}</span>
                                </div>

                                <div className="order-card-info">
                                    <div className="order-card-row">
                                        <span className="order-card-label">Cashier</span>
                                        <span className="order-card-value">: Admin</span>
                                    </div>
                                    <div className="order-card-row">
                                        <span className="order-card-label">Customer</span>
                                        <span className="order-card-value">: Walk in Customer</span>
                                    </div>
                                    <div className="order-card-row">
                                        <span className="order-card-label">Items</span>
                                        <span className="order-card-value">: {order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                                    </div>
                                    <div className="order-card-row">
                                        <span className="order-card-label">Payment</span>
                                        <span className="order-card-value">
                                            : <span
                                                className="order-payment-badge"
                                                style={{ background: getPaymentBadgeColor(order.paymentMethod) }}
                                            >
                                                {order.paymentMethod}
                                            </span>
                                        </span>
                                    </div>
                                    <div className="order-card-row">
                                        <span className="order-card-label">Total</span>
                                        <span className="order-card-value order-card-total">: ${order.total.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="order-card-actions">
                                    <button className="order-action-btn btn-open-order">Open Order</button>
                                    <button className="order-action-btn btn-view-products">View Products</button>
                                    <button
                                        className="order-action-btn btn-print-receipt"
                                        onClick={() => handlePrintOrder(order)}
                                    >🖨 Print</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    )
}

export default ViewOrdersModal
