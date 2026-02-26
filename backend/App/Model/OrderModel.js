const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema({
    items: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'product' },
            name: { type: String },
            price: { type: Number },
            quantity: { type: Number }
        }
    ],
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    paymentMethod: { type: String, required: true },
    receivedAmount: { type: Number, default: 0 },
    payingAmount: { type: Number, default: 0 },
    change: { type: Number, default: 0 },
    paymentReceiver: { type: String, default: '' },
    paymentNote: { type: String, default: '' },
    saleNote: { type: String, default: '' },
    staffNote: { type: String, default: '' },
    status: { type: String, default: 'paid' }
}, { timestamps: true })

const OrderData = mongoose.model('order', OrderSchema)
module.exports = OrderData
