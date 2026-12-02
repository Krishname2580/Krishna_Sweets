
const Category = require('../models/Category');
const Product = require('../models/Product');

class CategoryController {

    // CREATE CATEGORY
    async createCategory(req, res) {
        try {
            const { name, description } = req.body;

            if (!name) {
                return res.status(400).json({
                    success: false,
                    message: 'Category name is required'
                });
            }

            const image = req.file
                ? `/uploads/${req.file.filename}`
                : '';

            const category = await Category.create({
                name,
                description,
                image
            });

            return res.status(201).json({
                success: true,
                message: 'Category created successfully',
                data: category
            });

        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: 'This category already exists'
                });
            }

            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // GET ALL CATEGORIES
    async getAllCategories(req, res) {
        try {
            const categories = await Category.find()
                .sort({ createdAt: -1 });

            return res.status(200).json({
                success: true,
                total: categories.length,
                data: categories
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // GET SINGLE CATEGORY
    async getSingleCategory(req, res) {
        try {
            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category ID'
                });
            }

            const category = await Category.findById(id);

            if (!category) {
                return res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
            }

            return res.status(200).json({
                success: true,
                data: category
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // UPDATE CATEGORY
    async updateCategory(req, res) {
        try {
            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category ID'
                });
            }

            const category = await Category.findById(id);

            if (!category) {
                return res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
            }

            const allowedFields = ['name', 'description', 'isActive'];
            const updateData = {};

            allowedFields.forEach((field) => {
                if (req.body[field] !== undefined) {
                    updateData[field] = req.body[field];
                }
            });

            if (req.file) {
                updateData.image = `/uploads/${req.file.filename}`;
            }

            const updatedCategory = await Category.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            );

            // Keep the product category name in sync if renamed.
            if (
                updateData.name &&
                updateData.name !== category.name
            ) {
                await Product.updateMany(
                    { categoryId: id },
                    { $set: { category: updateData.name } }
                );
            }

            return res.status(200).json({
                success: true,
                message: 'Category updated successfully',
                data: updatedCategory
            });

        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: 'This category name already exists'
                });
            }

            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // DELETE CATEGORY
    async deleteCategory(req, res) {
        try {
            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category ID'
                });
            }

            const category = await Category.findById(id);

            if (!category) {
                return res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
            }

            const linkedProducts = await Product.countDocuments({
                $or: [
                    { categoryId: id },
                    { category: category.name }
                ]
            });

            if (linkedProducts > 0) {
                return res.status(409).json({
                    success: false,
                    message: 'Cannot delete this category because products are assigned to it'
                });
            }

            await Category.findByIdAndDelete(id);

            return res.status(200).json({
                success: true,
                message: 'Category deleted successfully'
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new CategoryController();
