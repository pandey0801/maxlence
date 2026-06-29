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
  loginValidation,
  resetPasswordValidation,
} = require("../validators/auth.validator");

router.post(
  "/register",
  registerValidation,
  validate,
  authController.register
);


router.get(
  "/verify-email",
  authController.verifyEmail
);

router.post(
  "/login",
  loginValidation,
  validate,
  authController.login
);

router.post(
  "/refresh-token",
  authController.refreshToken
);

router.post(
  "/logout",
  authController.logout
);

router.post(
  "/forgot-password",
  authController.forgotPassword
);

router.post(
  "/reset-password",
  resetPasswordValidation,
  validate,
  authController.resetPassword
);


module.exports = router;