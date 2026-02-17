const User = require('../models/user');
const bcrypt = require('bcrypt');
const authUtils = require('../utils/authUtils');

const userController = {
    register : async (req, res) => {
        try {
            const { username, email, password, role } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await User.create({ username, email, password: hashedPassword, role });
            const token = authUtils.generateToken(user);
            const refreshToken = authUtils.generateRefresh(user);
            const payload = {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                access_token: token,
                refresh_token: refreshToken,
                expiresIn: 1 * 60 * 1000,
            }
            res.status(201).json({ success: true, message: 'User created successfully', code: 201, data: payload });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    },
    login : async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found', code: 404, data: null });
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, message: 'Invalid credentials', code: 401, data: null });
            }
            const token = authUtils.generateToken(user);
            const refreshToken = authUtils.generateRefresh(user);
            const payload = {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                access_token: token,
                refresh_token: refreshToken,
                expiresIn: 1 * 60 * 1000,
            }
            res.status(200).json({ success: true, message: 'Login successful', code: 200, data: payload });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    },
    updateUser : async (req, res) => {
        try {
            const { id } = req.params;
            const body = req.body;
            const user = await User.findById(id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found', code: 404, data: null });
            }
            user.username = body.username || user.username;
            user.email = body.email || user.email;
            user.role = body.role || user.role;
            await user.save();

            res.status(200).json({ success: true, message: 'User updated successfully', code: 200, data: user});
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    }, 
    getAllUsers : async (req, res) => {
        const { page = 1, limit = 10, search = '' } = req.query;
        const skip = (page - 1) * limit;
        try {
            const users = await User.find(
                { $or: [
                        {username: { $regex: search, $options: 'i' } }, 
                        { email: { $regex: search, $options: 'i' } }, 
                        { role: { $regex: search, $options: 'i' } }
                    ] }).select('username email role isActive').skip(skip).limit(limit);
            const total = await User.countDocuments();
            const totalPages = Math.ceil(total / limit);
            const payload = {
                users,
                total,
                totalPages,
                currentPage: page
            }
            res.status(200).json({ success: true, message: 'Users fetched successfully', code: 200, data: payload });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    },

    getUserById : async (req, res) => {
        try {
            const { id } = req.params;
            const user = await User.findById(id).select('username email role isActive');
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found', code: 404, data: null });
            }
            res.status(200).json({ success: true, message: 'User fetched successfully', code: 200, data: user });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    },
    deleteUser : async (req, res) => {
            try {
            const { id } = req.params;
            const user = await User.findById(id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found', code: 404, data: null });
            }
            user.isActive = false;
            await user.save();
            res.status(204).json({ success: true, message: 'User deleted successfully', code: 204 });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error', code: 500, error: error.message, data: null });
        }
    }
}

module.exports = userController;