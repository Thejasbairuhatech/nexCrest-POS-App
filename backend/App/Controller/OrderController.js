const OrderData = require('../Model/OrderModel')

// Create order
const CreateOrder = async (req, res) => {
    let data = new OrderData(req.body)
    try {
        const saveOrder = await data.save()
        res.status(201).send({ message: "Order placed successfully", saveOrder })
    } catch (err) {
        res.status(500).send({ message: 'Cannot place order', err })
    }
}

// Get all orders
const GetAllOrders = async (req, res) => {
    try {
        const allOrders = await OrderData.find().sort({ createdAt: -1 })
        res.status(200).send({ message: "Orders fetched successfully", data: allOrders })
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch orders', err })
    }
}

module.exports = { CreateOrder, GetAllOrders }
