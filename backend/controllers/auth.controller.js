// const { register, login, refresh, logout, forgotPassword, resetPassword } = require('../services/auth.service');

// const registerController = async (req, res) => {
//   try {
//     const user = await register(req.body);
//     res.status(201).json({ message: 'Registered', user });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// const loginController = async (req, res) => {
//   const result = await login(req, res);
// };

// const refreshController = async (req, res) => {
//   await refresh(req, res);
// };

// const logoutController = async (req, res) => {
//   await logout(req, res);
// };

// const forgotPasswordController = async (req, res) => {
//   await forgotPassword(req, res);
// };

// const resetPasswordController = async (req, res) => {
//   await resetPassword(req, res);
// };

// module.exports = {
//   registerController,
//   loginController,
//   refreshController,
//   logoutController,
//   forgotPasswordController,
//   resetPasswordController,
// };


const authService = require("../services/auth.service");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const register = async (req, res) => {
  try {
    const user = await authService.registerUser(req.body);
    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
};



const verifyEmail = async (req, res) => {
  try {

    const { token } = req.query;
    console.log("verifyEmail =>", token)
    const decoded = jwt.verify(
      token,
      process.env.EMAIL_VERIFY_SECRET
    );

    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.isVerified = true;

    await user.save();

    return res.json({
      success: true,
      message: "Email Verified Successfully",
    });

  } catch (err) {

    return res.status(400).json({
      success: false,
      message: "Invalid Token",
    });

  }
};


const login = async (req, res) => {
  console.log("login ->", req.body)
  try {

    const result =
      await authService.loginUser(req.body);

    return res.status(200).json({

      success: true,

      accessToken: result.accessToken,

      refreshToken: result.refreshToken,

      user: {
        id: result.user.id,
        name: result.user.name,
        email: result.user.email
      }

    });

  } catch (err) {

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

};

const refreshToken = async (req, res) => {
  console.log("refreshToken -> ", req.body.refreshToken)
  try {

    const { refreshToken } = req.body;

    const accessToken =
      await authService.refreshAccessToken(
        refreshToken
      );

    return res.json({
      success: true,
      accessToken
    });

  } catch (err) {

    return res.status(401).json({
      success: false,
      message: err.message
    });

  }

};

const logout = async (req, res) => {

  try {
    const { refreshToken } = req.body;
    await authService.logoutUser(refreshToken);
    return res.json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

const forgotPassword = async (req, res) => {

  try {

    await authService.forgotPassword(
      req.body.email
    );

    return res.json({
      success: true,
      message:
        "If an account with that email exists, a password reset link has been sent."
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

const resetPassword = async (req, res) => {

  try {

    await authService.resetPassword(req.body);

    return res.json({

      success: true,

      message: "Password reset successfully"

    });

  } catch (err) {

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

};

module.exports = {
  register, verifyEmail, login, refreshToken, logout, forgotPassword, resetPassword
};