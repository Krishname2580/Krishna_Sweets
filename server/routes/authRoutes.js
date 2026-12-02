
const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const AdminAuth = require('../middleware/AdminAuth');

// ADMIN LOGIN - PUBLIC
router.post('/login', (req, res) =>
    AuthController.login(req, res)
);

// ADMIN PROFILE - PROTECTED
router.get('/me', AdminAuth, (req, res) =>
    AuthController.getProfile(req, res)
);

module.exports = router;
