
const express = require('express');
const router = express.Router();

const ProductController = require('../controllers/productController');
const AdminAuth = require('../middleware/AdminAuth');
const upload = require('../middleware/upload');

// PUBLIC: GET ALL PRODUCTS
router.get('/all', (req, res) =>
    ProductController.getAllProducts(req, res)
);

// PUBLIC: GET SINGLE PRODUCT
router.get('/:id', (req, res) =>
    ProductController.getSingleProduct(req, res)
);

// ADMIN ONLY: CREATE PRODUCT
router.post(
    '/create',
    AdminAuth,
    upload.array('images', 5),
    (req, res) => ProductController.createProduct(req, res)
);

// ADMIN ONLY: UPDATE PRODUCT
router.put(
    '/update/:id',
    AdminAuth,
    upload.array('images', 5),
    (req, res) => ProductController.updateProduct(req, res)
);

// ADMIN ONLY: DELETE PRODUCT
router.delete(
    '/delete/:id',
    AdminAuth,
    (req, res) => ProductController.deleteProduct(req, res)
);

module.exports = router;
