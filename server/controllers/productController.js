
const Product = require('../models/Product');

class ProductController {

    // CREATE PRODUCT
    async createProduct(req, res) {
        try {

            const {
                name,
                category,
                description,
                price,
                weight,
                isAvailable,
                isFeatured
            } = req.body;

            // const image = req.file
            //     ? `/uploads/${req.file.filename}`
            //     : req.body.image || '';

            const images = req.files
                ? req.files.map(file => `/uploads/${file.filename}`)
                : [];


            const product = new Product({
                name,
                category,
                description,
                price,
                weight,
                images,
                isAvailable,
                isFeatured
            });


            const savedProduct = await product.save();

            return res.status(201).json({
                success: true,
                message: 'Product Created Successfully',
                data: savedProduct
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }
    }


    // GET ALL PRODUCTS
    async getAllProducts(req, res) {
        try {

            const products = await Product.find().sort({
                createdAt: -1
            });

            return res.status(200).json({
                success: true,
                total: products.length,
                data: products
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    }


    // GET SINGLE PRODUCT
    async getSingleProduct(req, res) {
        try {

            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid Product ID'
                });
            }

            const product = await Product.findById(id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product Not Found'
                });
            }

            return res.status(200).json({
                success: true,
                data: product
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    }


    // UPDATE PRODUCT
    async updateProduct(req, res) {
        try {

            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid Product ID'
                });
            }

            const updateData = { ...req.body };

            // if (req.file) {
            //     updateData.image = `/uploads/${req.file.filename}`;
            // }

            if (req.files && req.files.length > 0) {
                const newImages = req.files.map(
                    file => `/uploads/${file.filename}`
                );

                const existingProduct = await Product.findById(id);

                if (!existingProduct) {
                    return res.status(404).json({
                        success: false,
                        message: 'Product Not Found'
                    });
                }

                updateData.images = [
                    ...(existingProduct.images || []),
                    ...newImages
                ];
            }
            
            const updatedProduct = await Product.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            );

            if (!updatedProduct) {
                return res.status(404).json({
                    success: false,
                    message: 'Product Not Found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Product Updated Successfully',
                data: updatedProduct
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }
    }


    // DELETE PRODUCT
    async deleteProduct(req, res) {
        try {

            const { id } = req.params;

            if (!require('mongoose').isValidObjectId(id)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid Product ID'
                });
            }

            const deletedProduct = await Product.findByIdAndDelete(id);

            if (!deletedProduct) {
                return res.status(404).json({
                    success: false,
                    message: 'Product Not Found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Product Deleted Successfully'
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    }

}

module.exports = new ProductController();
