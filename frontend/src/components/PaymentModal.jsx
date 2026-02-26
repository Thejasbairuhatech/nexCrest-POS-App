import { useState } from 'react'
import { createOrder } from '../services/api'

function PaymentModal({ show, onClose, cartItems, subtotal, tax, total, onPaymentConfirmed }) {
    const [paymentMethod, setPaymentMethod] = useState('Cash')
    const [discount, setDiscount] = useState(0)
    const [loading, setLoading] = useState(false)

    const discountAmount = parseFloat(discount) || 0
    const grandTotal = parseFloat((total - discountAmount).toFixed(2))

    const handleConfirm = async () => {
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
                total: grandTotal,
                paymentMethod
            }
            const res = await createOrder(orderData)
            onPaymentConfirmed(res.data.saveOrder)
        } catch (err) {
            console.log('Error placing order', err)
        } finally {
            setLoading(false)
        }
    }

    if (!show) return null

    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <div className="modal-box-header">
                    <h6>Payment</h6>
                    <button className="btn-close-modal" onClick={onClose}>×</button>
                </div>

                <div className="payment-method-tabs">
                    {['Cash', 'Card', 'UPI'].map(method => (
                        <button
                            key={method}
                            className={`payment-tab ${paymentMethod === method ? 'active' : ''}`}
                            onClick={() => setPaymentMethod(method)}
                        >
                            {method}
                        </button>
                    ))}
                </div>

                <div className="mb-3">
                    <label className="form-label" style={{ fontSize: '13px', fontWeight: '600', color: '#555' }}>
                        Discount ($)
                    </label>
                    <input
                        type="number"
                        className="form-control"
                        min="0"
                        max={total}
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        placeholder="Enter discount amount"
                        style={{ borderRadius: '8px' }}
                    />
                </div>

                <div className="payment-summary-box">
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (10%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                        <div className="summary-row" style={{ color: '#28C76F' }}>
                            <span>Discount</span>
                            <span>- ${discountAmount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="summary-row total-row">
                        <span>Total Payable</span>
                        <span>${grandTotal.toFixed(2)}</span>
                    </div>
                </div>

                <div className="d-flex gap-2 mt-3">
                    <button className="btn btn-outline-secondary flex-fill" onClick={onClose}>Cancel</button>
                    <button className="btn-payment flex-fill" onClick={handleConfirm} disabled={loading}>
                        {loading ? 'Processing...' : 'Confirm Payment'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PaymentModal
