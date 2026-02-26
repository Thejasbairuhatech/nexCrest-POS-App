const ProductData = require('../Model/ProductModel')

// Create product
const CreateProduct = async (req, res) => {
    let data = new ProductData(req.body)
    try {
        const saveProduct = await data.save()
        res.status(201).send({ message: "Product added successfully", saveProduct })
    } catch (err) {
        res.status(500).send({ message: 'Cannot add product', err })
    }
}

// Get all products — with optional search and category filter
const GetAllProducts = async (req, res) => {
    try {
        const { search, categoryId } = req.query

        const query = {}

        if (search) {
            query.name = { $regex: search, $options: 'i' }
        }

        if (categoryId) {
            query.categoryId = categoryId
        }

        const allProducts = await ProductData.find(query).populate('categoryId', 'name image')

        res.status(200).send({ message: "Products fetched successfully", data: allProducts })
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch products', err })
    }
}

// Get products by category
const GetProductsByCategory = async (req, res) => {
    try {
        const products = await ProductData.find({ categoryId: req.params.categoryId }).populate('categoryId', 'name image')

        if (products.length > 0) {
            res.status(200).send({ message: "Products fetched successfully", data: products })
        } else {
            res.status(400).send({ message: "No products found for this category" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch products', err })
    }
}

// Get product by ID
const GetProductById = async (req, res) => {
    try {
        const product = await ProductData.findById(req.params.id).populate('categoryId', 'name image')
        if (product) {
            res.status(200).send({ message: "Product fetched successfully", data: product })
        } else {
            res.status(400).send({ message: "Product not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch product', err })
    }
}

// Update product
const UpdateProduct = async (req, res) => {
    try {
        const updatedProduct = await ProductData.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (updatedProduct) {
            res.status(200).send({ message: "Product updated successfully", updatedProduct })
        } else {
            res.status(400).send({ message: "Product not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot update product', err })
    }
}

// Delete product
const DeleteProduct = async (req, res) => {
    try {
        const deletedProduct = await ProductData.findByIdAndDelete(req.params.id)
        if (deletedProduct) {
            res.status(200).send({ message: "Product deleted successfully", deletedProduct })
        } else {
            res.status(400).send({ message: "Product not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot delete product', err })
    }
}

module.exports = { CreateProduct, GetAllProducts, GetProductsByCategory, GetProductById, UpdateProduct, DeleteProduct }
