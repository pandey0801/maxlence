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

module.exports = {
  register,
};