const express = require('express');
const {
  registerUser,
  loginUser,
  getUsers,
  updateUser
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, (req, res) => {
  res.json(req.user);
});

router.get('/', protect, getUsers);
router.put('/:id', protect, updateUser);

module.exports = router;


