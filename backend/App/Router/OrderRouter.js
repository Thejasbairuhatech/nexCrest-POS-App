const express = require('express')
const Router = express.Router()
const { CreateOrder, GetAllOrders } = require('../Controller/OrderController')

Router.post('', CreateOrder)
Router.get('', GetAllOrders)

module.exports = Router
