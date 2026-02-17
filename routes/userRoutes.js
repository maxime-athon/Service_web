const express = require('express');

const userRoutes = express.Router();
const userController = require('../controllers/userController');
const { userRegisterValidator, userLoginValidator } = require('../validators/userValidator');
const auth = require('../middleware/auth');

userRoutes.post('/register', userRegisterValidator, userController.register);
userRoutes.post('/login', userLoginValidator, userController.login);

// Update un user
userRoutes.patch('/update/:id', auth, userController.updateUser);

// Get all users 
userRoutes.get('/users', auth, userController.getAllUsers);

// Get a user by id
userRoutes.get('/users/:id', auth, userController.getUserById);

// Delete a user by id
userRoutes.delete('/users/:id', auth, userController.deleteUser);

module.exports = userRoutes;