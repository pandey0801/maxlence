const express = require('express');
const router = express.Router();
const {
  getProfileController,
  updateProfileController,
  changePasswordController,
  getAllUsersController,
  deleteUserController,
} = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const { validateUpdateProfile, validateChangePassword } = require('../validators/user.validator');

router.get('/profile', authenticate, getProfileController);
router.put('/profile', authenticate, validateUpdateProfile, updateProfileController);
router.post('/change-password', authenticate, validateChangePassword, changePasswordController);

router.get('/', authenticate, authorize(['admin']), getAllUsersController);
router.delete('/:id', authenticate, authorize(['admin']), deleteUserController);

module.exports = router;
