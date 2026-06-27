// const express = require('express');
// const router = express.Router();
// const {
//   registerController,
//   loginController,
//   refreshController,
//   logoutController,
//   forgotPasswordController,
//   resetPasswordController,
// } = require('../controllers/auth.controller');
// const { validateRegister, validateLogin } = require('../validators/auth.validator');
// const { authenticate } = require('../middleware/auth.middleware');

// router.post('/register', validateRegister, registerController);
// router.post('/login', validateLogin, loginController);
// router.post('/refresh', refreshController);
// router.post('/logout', authenticate, logoutController);
// router.post('/forgot-password', forgotPasswordController);
// router.post('/reset-password', resetPasswordController);

// module.exports = router;


const express = require("express");

const router = express.Router();

const authController = require("../controllers/auth.controller");

const {
  registerValidation,
  validate,
} = require("../validators/auth.validator");

router.post(
  "/register",
  registerValidation,
  validate,
  authController.register
);

module.exports = router;