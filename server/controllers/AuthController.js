
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {

    // ADMIN LOGIN
    async login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Email and password are required'
                });
            }

            const admin = await Admin.findOne({
                email: email.toLowerCase().trim()
            }).select('+password');

            if (!admin) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            const isPasswordCorrect = await bcrypt.compare(
                password,
                admin.password
            );

            if (!isPasswordCorrect) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid email or password'
                });
            }

            if (!process.env.JWT_SECRET) {
                throw new Error('JWT_SECRET is missing in .env');
            }

            const token = jwt.sign(
                {
                    id: admin._id,
                    email: admin.email,
                    role: admin.role
                },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            return res.status(200).json({
                success: true,
                message: 'Admin login successful',
                token,
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role
                }
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // GET LOGGED-IN ADMIN PROFILE
    async getProfile(req, res) {
        try {
            const admin = await Admin.findById(req.admin.id);

            if (!admin) {
                return res.status(404).json({
                    success: false,
                    message: 'Admin not found'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Admin profile fetched successfully',
                data: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role
                }
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new AuthController();
