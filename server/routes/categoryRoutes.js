
const express = require('express');
const router = express.Router();

const CategoryController = require('../controllers/CategoryController');
const AdminAuth = require('../middleware/AdminAuth');
const upload = require('../middleware/upload');

// PUBLIC: GET ALL CATEGORIES
router.get('/all', (req, res) =>
    CategoryController.getAllCategories(req, res)
);

// PUBLIC: GET SINGLE CATEGORY
router.get('/:id', (req, res) =>
    CategoryController.getSingleCategory(req, res)
);

// ADMIN ONLY: CREATE CATEGORY
router.post(
    '/create',
    AdminAuth,
    upload.single('image'),
    (req, res) => CategoryController.createCategory(req, res)
);

// ADMIN ONLY: UPDATE CATEGORY
router.put(
    '/update/:id',
    AdminAuth,
    upload.single('image'),
    (req, res) => CategoryController.updateCategory(req, res)
);

// ADMIN ONLY: DELETE CATEGORY
router.delete(
    '/delete/:id',
    AdminAuth,
    (req, res) => CategoryController.deleteCategory(req, res)
);

module.exports = router;
