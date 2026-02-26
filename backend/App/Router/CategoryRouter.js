const express = require('express')
const Router = express.Router()
const { CreateCategory, GetAllCategories, GetCategoryById, UpdateCategory, DeleteCategory } = require('../Controller/CategoryController')

Router.post('', CreateCategory)
Router.get('', GetAllCategories)
Router.get('/:id', GetCategoryById)
Router.put('/:id', UpdateCategory)
Router.delete('/:id', DeleteCategory)

module.exports = Router
