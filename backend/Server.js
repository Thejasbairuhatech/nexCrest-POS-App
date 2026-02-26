const express = require('express')
const cors = require('cors')
const connectDataBase = require('./Utils/DataBase')
const CategoryRouter = require('./App/Router/CategoryRouter')
const ProductRouter = require('./App/Router/ProductRouter')
const OrderRouter = require('./App/Router/OrderRouter')

require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// category router
app.use('/api/categories', CategoryRouter)
// product router
app.use('/api/products', ProductRouter)
// order router
app.use('/api/orders', OrderRouter)

// connect to mongodb
connectDataBase()

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
