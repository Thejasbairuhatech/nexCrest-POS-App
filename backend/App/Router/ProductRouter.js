const express = require('express')
const Router = express.Router()
const { CreateProduct, GetAllProducts, GetProductsByCategory, GetProductById, UpdateProduct, DeleteProduct } = require('../Controller/ProductController')
const { GetAllCategories } = require('../Controller/CategoryController')

Router.post('', CreateProduct)
Router.get('', GetAllProducts)
Router.get('/categories', GetAllCategories)
Router.get('/category/:categoryId', GetProductsByCategory)
Router.get('/:id', GetProductById)
Router.put('/:id', UpdateProduct)
Router.delete('/:id', DeleteProduct)

module.exports = Router
