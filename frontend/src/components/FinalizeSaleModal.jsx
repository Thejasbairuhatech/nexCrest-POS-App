import { useState, useEffect } from 'react'

const ALL_PAYMENT_TYPES = [
    'Cash', 'Card', 'Points', 'Deposit',
    'Cheque', 'Gift Card', 'Scan', 'Pay Later', 'External', 'Split Bill'
]

function FinalizeSaleModal({ show, onClose, paymentMethod, grandTotal, onConfirm }) {
    const [receivedAmount, setReceivedAmount] = useState('')
    const [payingAmount, setPayingAmount] = useState('')
    const [paymentType, setPaymentType] = useState('Cash')
    const [paymentReceiver, setPaymentReceiver] = useState('')
    const [paymentNote, setPaymentNote] = useState('')
    const [saleNote, setSaleNote] = useState('')
    const [staffNote, setStaffNote] = useState('')
    const [error, setError] = useState('')

    // Sync with parent values when modal opens
    useEffect(() => {
        if (show) {
            setReceivedAmount(grandTotal.toFixed(2))
            setPayingAmount(grandTotal.toFixed(2))
            setPaymentType(paymentMethod || 'Cash')
            setPaymentReceiver('')
            setPaymentNote('')
            setSaleNote('')
            setStaffNote('')
            setError('')
        }
    }, [show, grandTotal, paymentMethod])

    const change = (parseFloat(receivedAmount) || 0) - (parseFloat(payingAmount) || 0)

    const handleConfirm = () => {
        const received = parseFloat(receivedAmount) || 0
        const paying = parseFloat(payingAmount) || 0

        if (!receivedAmount || received <= 0) {
            setError('Received amount is required and must be greater than 0.')
            return
        }
        if (received < paying) {
            setError('Received amount cannot be less than paying amount.')
            return
        }

        setError('')
        onConfirm({
            paymentMethod: paymentType,
            receivedAmount: received,
            payingAmount: paying,
            change: parseFloat(change.toFixed(2)),
            paymentReceiver,
            paymentNote,
            saleNote,
            staffNote,
            status: 'paid'
        })
    }

    if (!show) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="finalize-modal-box" onClick={e => e.stopPropagation()}>

                {/* Header */}
                <div className="finalize-modal-header">
                    <h6 className="finalize-modal-title">Finalize Sale</h6>
                    <button className="btn-finalize-close" onClick={onClose}>✕</button>
                </div>

                <div className="finalize-modal-body">

                    {/* Row 1: Received / Paying / Change */}
                    <div className="finalize-amounts-row">
                        <div className="finalize-field">
                            <label className="finalize-label">
                                Received Amount <span className="req">*</span>
                            </label>
                            <div className="finalize-input-wrap">
                                <span className="finalize-currency">$</span>
                                <input
                                    type="number"
                                    className="finalize-input"
                                    value={receivedAmount}
                                    min="0"
                                    onChange={e => setReceivedAmount(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="finalize-field">
                            <label className="finalize-label">
                                Paying Amount <span className="req">*</span>
                            </label>
                            <div className="finalize-input-wrap">
                                <span className="finalize-currency">$</span>
                                <input
                                    type="number"
                                    className="finalize-input"
                                    value={payingAmount}
                                    min="0"
                                    onChange={e => setPayingAmount(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="finalize-field">
                            <label className="finalize-label">Change</label>
                            <div className="finalize-input-wrap">
                                <span className="finalize-currency">$</span>
                                <input
                                    type="text"
                                    className="finalize-input finalize-change"
                                    value={change.toFixed(2)}
                                    readOnly
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment Type dropdown */}
                    <div className="finalize-field-full">
                        <label className="finalize-label">
                            Payment Type <span className="req">*</span>
                        </label>
                        <div className="finalize-select-wrap">
                            <select
                                className="finalize-select"
                                value={paymentType}
                                onChange={e => setPaymentType(e.target.value)}
                            >
                                {ALL_PAYMENT_TYPES.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                            <span className="finalize-select-chevron">▾</span>
                        </div>
                    </div>

                    {/* Payment Receiver */}
                    <div className="finalize-field-full">
                        <label className="finalize-label">Payment Receiver</label>
                        <input
                            type="text"
                            className="finalize-text-input"
                            value={paymentReceiver}
                            onChange={e => setPaymentReceiver(e.target.value)}
                            placeholder=""
                        />
                    </div>

                    {/* Payment Note */}
                    <div className="finalize-field-full">
                        <label className="finalize-label">Payment Note</label>
                        <textarea
                            className="finalize-textarea"
                            value={paymentNote}
                            onChange={e => setPaymentNote(e.target.value)}
                            placeholder="Type your message"
                            rows={3}
                        />
                    </div>

                    {/* Sale Note */}
                    <div className="finalize-field-full">
                        <label className="finalize-label">Sale Note</label>
                        <textarea
                            className="finalize-textarea"
                            value={saleNote}
                            onChange={e => setSaleNote(e.target.value)}
                            placeholder="Type your message"
                            rows={3}
                        />
                    </div>

                    {/* Staff Note */}
                    <div className="finalize-field-full">
                        <label className="finalize-label">Staff Note</label>
                        <textarea
                            className="finalize-textarea"
                            value={staffNote}
                            onChange={e => setStaffNote(e.target.value)}
                            placeholder="Type your message"
                            rows={3}
                        />
                    </div>

                </div>

                {/* Footer buttons */}
                {error && (
                    <div style={{ padding: '0 24px 8px', fontSize: '12px', color: '#EA5455', fontWeight: 500 }}>
                        ⚠ {error}
                    </div>
                )}
                <div className="finalize-modal-footer">
                    <button className="btn-finalize-cancel" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className="btn-finalize-confirm"
                        onClick={handleConfirm}
                    >
                        ✔ Confirm Sale
                    </button>
                </div>

            </div>
        </div>
    )
}

export default FinalizeSaleModal
