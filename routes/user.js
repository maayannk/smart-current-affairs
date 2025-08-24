const express = require('express');
const router = express.Router();
const userController = require('../controllers/usercontroller'); // Adjust path as needed

// POST /api/users/create - Create a new user
router.post('/signup', userController.createuser);
router.post('/signin',userController.loginUser);

// You can add more user routes here
// router.get('/', userController.getAllUsers);
// router.get('/:id', userController.getUserById);
// router.put('/:id', userController.updateUser);
// router.delete('/:id', userController.deleteUser);

module.exports = router;