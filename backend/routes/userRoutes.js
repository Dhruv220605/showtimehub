const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Define routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Dummy auth middleware for profile route
const authMiddleware = (req, res, next) => {
  // In a real app, verify JWT here
  req.user = { id: 'dummy_id' };
  next();
};

router.get('/profile', authMiddleware, userController.getProfile);

module.exports = router;
