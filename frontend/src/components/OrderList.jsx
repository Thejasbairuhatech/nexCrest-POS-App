import { useState } from 'react'
import OrderItem from './OrderItem'
import FinalizeSaleModal from './FinalizeSaleModal'
import { createOrder } from '../services/api'

const PAYMENT_METHODS = [
    { id: 'Cash',       icon: '💵' },
    { id: 'Card',       icon: '💳' },
    { id: 'Points',     icon: '🪙' },
    { id: 'Deposit',    icon: '🏦' },
    { id: 'Cheque',     icon: '📋' },
    { id: 'Gift Card',  icon: '🎁' },
    { id: 'Scan',       icon: '📱' },
    { id: 'Pay Later',  icon: '⏰' },
    { id: 'External',   icon: '🔗' },
    { id: 'Split Bill', icon: '✂️' },
]

function OrderList({ cart, onOrderPlaced }) {
    const { cartItems, removeFromCart, incrementQty, decrementQty, clearCart, subtotal, tax } = cart

    const [orderId] = useState('#ORD' + Math.floor(100 + Math.random() * 900))
    const [paymentMethod, setPaymentMethod] = useState('Cash')
    const [discount, setDiscount] = useState('')
    const [showFinalize, setShowFinalize] = useState(false)
    const [finalizeData, setFinalizeData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const discountAmount = parseFloat(discount) || 0
    const shipping = 0.00
    const coupon = 0.00
    const grandTotal = parseFloat((subtotal + tax + shipping - discountAmount - coupon).toFixed(2))

    const handlePrintOrder = () => {
        if (cartItems.length === 0) return

        const printWindow = window.open('', '_blank', 'width=480,height=700')
        const dateStr = new Date().toLocaleString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })

        const itemRows = cartItems.map((item, i) => `
            <tr>
                <td>${i + 1}</td>
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `).join('')

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Order Slip - ${orderId}</title>
                <style>
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body { font-family: 'Courier New', monospace; font-size: 12px; color: #333; background: #F5F7FA; }
                    .preview-bar { position: fixed; top: 0; left: 0; right: 0; background: #1B2850; padding: 12px 24px; display: flex; align-items: center; justify-content: space-between; z-index: 100; }
                    .preview-bar-title { color: white; font-family: Arial,sans-serif; font-size: 14px; font-weight: 700; }
                    .btn-print { background: #FF9F43; color: white; border: none; padding: 9px 24px; border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer; font-family: Arial,sans-serif; }
                    .btn-print:hover { background: #e8892d; }
                    .slip-wrap { max-width: 420px; margin: 72px auto 40px; background: white; border-radius: 12px; box-shadow: 0 4px 24px rgba(0,0,0,0.10); padding: 28px 24px; }
                    .center { text-align: center; }
                    .logo { width: 48px; height: 48px; background: #FF9F43; border-radius: 50%; line-height: 48px; text-align: center; color: white; font-size: 22px; font-weight: 800; margin: 0 auto 8px; }
                    .company { font-family: Arial,sans-serif; font-size: 17px; font-weight: 800; color: #1B2850; }
                    .sub { font-size: 11px; color: #888; margin: 2px 0 8px; }
                    .divider { border: none; border-top: 1px dashed #CCC; margin: 10px 0; }
                    .slip-title { font-family: Arial,sans-serif; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #1B2850; text-align: center; margin: 6px 0; }
                    .detail-row { display: flex; justify-content: space-between; font-size: 12px; padding: 3px 0; }
                    .detail-row span:first-child { color: #888; min-width: 100px; }
                    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                    th { border-bottom: 1px solid #333; padding: 6px 4px; font-size: 11px; text-align: left; font-weight: 700; }
                    td { padding: 6px 4px; border-bottom: 1px solid #EEE; font-size: 11px; }
                    .s-row { display: flex; justify-content: space-between; font-size: 12px; padding: 4px 0; color: #555; }
                    .s-row.red span:last-child { color: #EA5455; }
                    .total-row { display: flex; justify-content: space-between; font-family: Arial,sans-serif; font-size: 15px; font-weight: 800; color: #1B2850; padding: 8px 0; }
                    .payment-row { text-align: center; margin: 12px 0 4px; font-size: 12px; color: #555; }
                    .payment-badge { display: inline-block; background: #1B2850; color: white; padding: 3px 14px; border-radius: 12px; font-size: 12px; font-weight: 700; }
                    .footer { text-align: center; font-size: 11px; color: #aaa; margin-top: 14px; line-height: 1.8; }
                    @media print {
                        body { background: white; }
                        .preview-bar { display: none; }
                        .slip-wrap { margin: 0; box-shadow: none; border-radius: 0; padding: 20px; }
                    }
                </style>
            </head>
            <body>
                <div class="preview-bar">
                    <span class="preview-bar-title">🖨 Order Slip Preview — ${orderId}</span>
                    <button class="btn-print" onclick="window.print()">Print Order</button>
                </div>

                <div class="slip-wrap">
                    <div class="center">
                        <div class="logo">N</div>
                        <div class="company">Nexcrest POS</div>
                        <div class="sub">Your Trusted Shopping Partner</div>
                        <hr class="divider" />
                        <div class="slip-title">Order Slip</div>
                        <hr class="divider" />
                    </div>

                    <div class="detail-row"><span>Order ID</span><span>${orderId}</span></div>
                    <div class="detail-row"><span>Date</span><span>${dateStr}</span></div>
                    <div class="detail-row"><span>Cashier</span><span>Admin</span></div>
                    <div class="detail-row"><span>Customer</span><span>Walk in Customer</span></div>

                    <hr class="divider" />

                    <table>
                        <thead>
                            <tr><th>#</th><th>Item</th><th>Price</th><th>Qty</th><th>Total</th></tr>
                        </thead>
                        <tbody>${itemRows}</tbody>
                    </table>

                    <hr class="divider" />

                    <div class="s-row"><span>Shipping</span><span>$0.00</span></div>
                    <div class="s-row"><span>Tax (10%)</span><span>$${tax.toFixed(2)}</span></div>
                    <div class="s-row"><span>Coupon</span><span>$0.00</span></div>
                    ${discountAmount > 0 ? `<div class="s-row red"><span>Discount</span><span>- $${discountAmount.toFixed(2)}</span></div>` : ''}
                    <div class="s-row"><span>Sub Total</span><span>$${subtotal.toFixed(2)}</span></div>

                    <hr class="divider" />

                    <div class="total-row"><span>Total Payable</span><span>$${grandTotal > 0 ? grandTotal.toFixed(2) : '0.00'}</span></div>

                    <div class="payment-row">
                        Payment Method: <span class="payment-badge">${paymentMethod}</span>
                    </div>

                    <hr class="divider" />

                    <div class="footer">
                        Thank You For Shopping With Us<br/>
                        Please Come Again &bull; Nexcrest POS
                    </div>
                </div>
            </body>
            </html>
        `)

        printWindow.document.close()
        printWindow.focus()
    }

    const openFinalize = (method) => {
        if (cartItems.length === 0) return
        setPaymentMethod(method)
        setShowFinalize(true)
    }

    // Step 1: Confirm Sale — just saves payment details to state, no API call
    const handleConfirmFinalize = (data) => {
        setFinalizeData(data)
        setPaymentMethod(data.paymentMethod)
        setShowFinalize(false)
        setError('')
    }

    // Step 2: Place Order — uses saved finalizeData to create order via API
    const handlePlaceOrder = async () => {
        if (cartItems.length === 0 || loading) return
        if (!finalizeData) {
            setError('Please select a payment method and confirm payment details first.')
            return
        }
        setError('')
        setLoading(true)
        try {
            const orderData = {
                items: cartItems.map(item => ({
                    productId: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                })),
                subtotal,
                discount: discountAmount,
                tax,
                total: grandTotal > 0 ? grandTotal : 0,
                paymentMethod: finalizeData.paymentMethod,
                receivedAmount: finalizeData.receivedAmount,
                payingAmount: finalizeData.payingAmount,
                change: finalizeData.change,
                paymentReceiver: finalizeData.paymentReceiver,
                paymentNote: finalizeData.paymentNote,
                saleNote: finalizeData.saleNote,
                staffNote: finalizeData.staffNote,
                status: finalizeData.status
            }
            const res = await createOrder(orderData)
            onOrderPlaced(res.data.saveOrder)
            setDiscount('')
            setFinalizeData(null)
            setPaymentMethod('Cash')
        } catch (err) {
            console.log('Error placing order', err)
            setError('Failed to place order. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="order-panel">

            {/* Fixed Header */}
            <div className="order-header">
                <div className="d-flex align-items-center gap-2">
                    <h6 className="order-title">Order List</h6>
                    <span className="order-id-badge">{orderId}</span>
                </div>
                <button className="btn-order-trash" onClick={clearCart}>🗑</button>
            </div>

            {/* Scrollable Body */}
            <div className="order-scroll-body">

                {/* Customer Information */}
                <div className="customer-section">
                    <p className="section-label">Customer Information</p>
                    <div className="customer-input-row">
                        <div className="walk-in-select">
                            <span>Walk in Customer</span>
                            <span className="select-chevron">▾</span>
                        </div>
                        <button className="btn-cust-icon green">👤</button>
                        <button className="btn-cust-icon teal">⇄</button>
                    </div>
                    <div className="customer-loyalty-card">
                        <div className="loyalty-info">
                            <div className="loyalty-name">James Anderson</div>
                            <div className="loyalty-badges">
                                <span>Bonus : <span className="badge-teal">148</span></span>
                                <span className="badge-sep">|</span>
                                <span>Loyality : <span className="badge-green">$20</span></span>
                            </div>
                        </div>
                        <button className="btn-loyalty-apply">Apply</button>
                    </div>
                </div>

                {/* Order Details */}
                <div className="order-details-header">
                    <div className="d-flex align-items-center gap-2">
                        <span className="section-label" style={{ margin: 0 }}>Order Details</span>
                        <span className="items-count-badge">Items : {cartItems.length}</span>
                    </div>
                    {cartItems.length > 0 && (
                        <button className="btn-clear-all" onClick={clearCart}>Clear all</button>
                    )}
                </div>

                {/* Table Header */}
                <div className="order-table-head">
                    <span>Item</span>
                    <span>QTY</span>
                    <span>Cost</span>
                </div>

                {/* Items List */}
                <div className="order-items">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <span style={{ fontSize: '36px' }}>🛒</span>
                            <p>No items added</p>
                            <small>Click a product to add</small>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <OrderItem
                                key={item._id}
                                item={item}
                                onIncrement={incrementQty}
                                onDecrement={decrementQty}
                                onRemove={removeFromCart}
                            />
                        ))
                    )}
                </div>

                {/* Discount Promo Card */}
                {discountAmount > 0 && (
                    <div className="discount-promo-card">
                        <div className="discount-promo-icon">🏷️</div>
                        <div className="discount-promo-text">
                            <div className="discount-promo-title">Discount 5%</div>
                            <div className="discount-promo-sub">For ${discountAmount.toFixed(2)} off — all items</div>
                        </div>
                        <button className="discount-promo-remove" onClick={() => setDiscount('')}>🗑</button>
                    </div>
                )}

                {/* Payment Summary */}
                <div className="payment-summary-section">
                    <p className="section-label">Payment Summary</p>

                    <div className="ps-row">
                        <span>Shipping</span>
                        <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="ps-row">
                        <span>Tax (10%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="ps-row">
                        <span>Coupon</span>
                        <span>${coupon.toFixed(2)}</span>
                    </div>

                    {/* Discount — always visible input */}
                    <div className="ps-discount-row">
                        <span className="ps-discount-label">Discount ($)</span>
                        <input
                            type="number"
                            className="ps-discount-input"
                            value={discount}
                            min="0"
                            placeholder="0.00"
                            onChange={e => setDiscount(e.target.value)}
                        />
                    </div>
                    {discountAmount > 0 && (
                        <div className="ps-applied-note">
                            ✅ Discount of ${discountAmount.toFixed(2)} applied
                        </div>
                    )}

                    <div className="ps-row">
                        <span>Sub Total</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="ps-divider"></div>
                    <div className="ps-row ps-total-row">
                        <span>Total Payable</span>
                        <span>${grandTotal > 0 ? grandTotal.toFixed(2) : '0.00'}</span>
                    </div>
                </div>

                {/* Select Payment */}
                <div className="select-payment-section">
                    <p className="section-label">Select Payment</p>
                    {cartItems.length === 0 && (
                        <p className="pm-hint">Add items to cart to select payment</p>
                    )}
                    <div className="payment-methods-grid">
                        {PAYMENT_METHODS.map(method => (
                            <button
                                key={method.id}
                                className={`pm-btn ${finalizeData && finalizeData.paymentMethod === method.id ? 'active' : ''} ${cartItems.length === 0 ? 'disabled' : ''}`}
                                onClick={() => openFinalize(method.id)}
                                disabled={cartItems.length === 0}
                            >
                                <span className="pm-icon">{method.icon}</span>
                                <span className="pm-label">{method.id}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Payment Confirmed Card */}
                {finalizeData && (
                    <div className="payment-confirmed-card">
                        <div className="payment-confirmed-icon">✅</div>
                        <div className="payment-confirmed-info">
                            <div className="payment-confirmed-title">Payment Details Confirmed</div>
                            <div className="payment-confirmed-sub">
                                {finalizeData.paymentMethod} &nbsp;|&nbsp; Received: ${parseFloat(finalizeData.receivedAmount).toFixed(2)} &nbsp;|&nbsp; Change: ${parseFloat(finalizeData.change).toFixed(2)}
                            </div>
                        </div>
                        <button
                            className="payment-confirmed-edit"
                            onClick={() => {
                                setPaymentMethod(finalizeData.paymentMethod)
                                setShowFinalize(true)
                            }}
                        >✏️ Edit</button>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="order-error-msg">{error}</div>
                )}

                {/* Bottom Action Buttons */}
                <div className="order-action-btns">
                    <button
                        className="btn-print-order"
                        disabled={cartItems.length === 0}
                        onClick={handlePrintOrder}
                    >🖨 Print Order</button>
                    <button
                        className="btn-place-order"
                        disabled={cartItems.length === 0 || loading}
                        onClick={handlePlaceOrder}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Processing...
                            </>
                        ) : '🛒 Place Order'}
                    </button>
                </div>

            </div>

            <FinalizeSaleModal
                show={showFinalize}
                onClose={() => setShowFinalize(false)}
                paymentMethod={paymentMethod}
                grandTotal={grandTotal > 0 ? grandTotal : 0}
                onConfirm={handleConfirmFinalize}
            />

        </div>
    )
}

export default OrderList
