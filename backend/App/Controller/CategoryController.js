const CategoryData = require('../Model/CategoryModel')

// Create category
const CreateCategory = async (req, res) => {
    let data = new CategoryData(req.body)
    try {
        const saveCategory = await data.save()
        res.status(200).send({ message: "Category added successfully", saveCategory })
    } catch (err) {
        res.status(500).send({ message: 'Cannot add category', err })
    }
}

// Get all categories
const GetAllCategories = async (req, res) => {
    try {
        const allCategories = await CategoryData.find()
        if (allCategories) {
            res.status(200).send({ message: "Categories fetched successfully", data: allCategories })
        } else {
            res.status(400).send({ message: "No categories found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch categories', err })
    }
}

// Get category by ID
const GetCategoryById = async (req, res) => {
    try {
        const category = await CategoryData.findById(req.params.id)
        if (category) {
            res.status(200).send({ message: "Category fetched successfully", data: category })
        } else {
            res.status(400).send({ message: "Category not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot fetch category', err })
    }
}

// Update category
const UpdateCategory = async (req, res) => {
    try {
        const updatedCategory = await CategoryData.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (updatedCategory) {
            res.status(200).send({ message: "Category updated successfully", updatedCategory })
        } else {
            res.status(400).send({ message: "Category not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot update category', err })
    }
}

// Delete category
const DeleteCategory = async (req, res) => {
    try {
        const deletedCategory = await CategoryData.findByIdAndDelete(req.params.id)
        if (deletedCategory) {
            res.status(200).send({ message: "Category deleted successfully", deletedCategory })
        } else {
            res.status(400).send({ message: "Category not found" })
        }
    } catch (err) {
        res.status(500).send({ message: 'Cannot delete category', err })
    }
}

module.exports = { CreateCategory, GetAllCategories, GetCategoryById, UpdateCategory, DeleteCategory }
