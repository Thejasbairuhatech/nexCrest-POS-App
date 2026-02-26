function ReceiptModal({ show, onClose, order }) {
    if (!show || !order) return null

    const invoiceNo = 'INV-' + order._id.slice(-6).toUpperCase()
    const saleNo = Math.floor(10 + Math.random() * 90)

    const handlePrint = () => {
        const printWindow = window.open('', '_blank', 'width=500,height=750')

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

        const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        })

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Receipt - ${invoiceNo}</title>
                <style>
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body { font-family: 'Courier New', monospace; font-size: 12px; color: #333; max-width: 380px; margin: 0 auto; padding: 20px; }
                    .center { text-align: center; }
                    .logo { width: 52px; height: 52px; background: #FF9F43; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: 800; margin: 0 auto 8px; }
                    .company-name { font-family: Arial,sans-serif; font-size: 18px; font-weight: 800; color: #1B2850; margin-bottom: 2px; }
                    .company-sub { font-size: 11px; color: #888; }
                    .contact { font-size: 11px; color: #555; margin: 6px 0 10px; }
                    .divider { border: none; border-top: 1px dashed #CCC; margin: 8px 0; }
                    .tax-title { font-family: Arial,sans-serif; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #1B2850; margin: 6px 0; text-align: center; }
                    .detail-row { display: flex; justify-content: space-between; font-size: 11.5px; padding: 2px 0; color: #444; }
                    .detail-row span:first-child { color: #888; min-width: 90px; }
                    table { width: 100%; border-collapse: collapse; margin: 8px 0; }
                    th { border-bottom: 1px solid #333; padding: 5px 3px; font-size: 11px; text-align: left; font-weight: 700; }
                    td { padding: 4px 3px; border-bottom: 1px solid #EEE; font-size: 11px; color: #444; }
                    .s-row { display: flex; justify-content: space-between; font-size: 12px; padding: 3px 0; color: #444; }
                    .total-row { display: flex; justify-content: space-between; font-family: Arial,sans-serif; font-size: 15px; font-weight: 800; color: #1B2850; padding: 6px 0 2px; }
                    .vat { font-size: 10px; color: #aaa; text-align: center; margin: 8px 0; line-height: 1.5; }
                    .barcode-wrap { display: flex; flex-direction: column; align-items: center; margin: 10px 0; }
                    .bars { display: flex; align-items: flex-end; gap: 2px; height: 40px; }
                    .sale-no { font-size: 11px; color: #666; margin-top: 4px; letter-spacing: 1px; }
                    .thankyou { text-align: center; font-size: 11.5px; font-weight: 600; color: #555; margin: 10px 0 4px; line-height: 1.5; }
                </style>
            </head>
            <body>
                <div class="center">
                    <div class="logo">N</div>
                    <div class="company-name">Nexcrest POS</div>
                    <div class="company-sub">Your Trusted Shopping Partner</div>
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
            </body>
            </html>
        `)

        printWindow.document.close()
        printWindow.focus()
        setTimeout(() => {
            printWindow.print()
            printWindow.close()
        }, 400)
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="receipt-modal-box" onClick={e => e.stopPropagation()}>

                {/* Top bar */}
                <div className="receipt-modal-topbar">
                    <h6>Print Receipt</h6>
                    <button className="btn-close-modal" onClick={onClose}>×</button>
                </div>

                {/* Scrollable receipt preview */}
                <div className="receipt-print-area">

                    <div className="receipt-company-header">
                        <div className="receipt-logo-circle">N</div>
                        <h4 className="receipt-company-name">Nexcrest POS</h4>
                        <p className="receipt-company-sub">Your Trusted Shopping Partner</p>
                        <p className="receipt-contact">📞 +1 (800) 123-4567 &nbsp;|&nbsp; ✉ info@nexcrest.com</p>
                        <div className="receipt-divider"></div>
                        <h6 className="receipt-tax-invoice-title">Tax Invoice</h6>
                        <div className="receipt-divider"></div>
                    </div>

                    <div className="receipt-customer-details">
                        <div className="receipt-detail-row">
                            <span>Name</span><span>: Walk in Customer</span>
                        </div>
                        <div className="receipt-detail-row">
                            <span>Customer Id</span><span>: CUST-001</span>
                        </div>
                        <div className="receipt-detail-row">
                            <span>Invoice No</span><span>: {invoiceNo}</span>
                        </div>
                        <div className="receipt-detail-row">
                            <span>Date</span>
                            <span>: {new Date(order.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric', month: 'short', day: 'numeric'
                            })}</span>
                        </div>
                        <div className="receipt-detail-row">
                            <span>Payment</span><span>: {order.paymentMethod}</span>
                        </div>
                    </div>

                    <div className="receipt-divider"></div>

                    <table className="receipt-items-table">
                        <thead>
                            <tr>
                                <th>#</th><th>Item</th><th>Price</th><th>Qty</th><th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>${item.price.toFixed(2)}</td>
                                    <td>{item.quantity}</td>
                                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="receipt-divider"></div>

                    <div className="receipt-summary-block">
                        <div className="receipt-summary-row">
                            <span>Sub Total</span><span>${order.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="receipt-summary-row">
                            <span>Discount</span><span>- ${(order.discount || 0).toFixed(2)}</span>
                        </div>
                        <div className="receipt-summary-row">
                            <span>Shipping</span><span>$0.00</span>
                        </div>
                        <div className="receipt-summary-row">
                            <span>Tax (10%)</span><span>${order.tax.toFixed(2)}</span>
                        </div>
                        <div className="receipt-summary-row">
                            <span>Total Bill</span><span>${order.total.toFixed(2)}</span>
                        </div>
                        <div className="receipt-summary-row">
                            <span>Due</span><span>$0.00</span>
                        </div>
                        <div className="receipt-divider"></div>
                        <div className="receipt-total-payable-row">
                            <span>Total Payable</span><span>${order.total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="receipt-divider"></div>

                    <p className="receipt-vat-note">
                        * All prices are inclusive of VAT. This invoice is computer generated and does not require a signature.
                    </p>

                    <div className="receipt-barcode-area">
                        <div className="receipt-barcode-lines">
                            {Array.from({ length: 30 }).map((_, i) => (
                                <div key={i} className="barcode-line" style={{ width: i % 3 === 0 ? '3px' : '1.5px' }} />
                            ))}
                        </div>
                        <p className="receipt-sale-no">Sale {saleNo}</p>
                    </div>

                    <p className="receipt-thank-you">Thank You For Shopping With Us. Please Come Again</p>

                </div>

                {/* Print Button */}
                <div className="receipt-print-btn-wrap">
                    <button className="btn-receipt-print" onClick={handlePrint}>
                        🖨️ Print Receipt
                    </button>
                </div>

            </div>
        </div>
    )
}

export default ReceiptModal
