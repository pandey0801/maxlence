// const bcrypt = require('bcryptjs');
// const jwt = require('../utils/jwt');
// const User = require('../models/User');
// const RefreshToken = require('../models/RefreshToken');
// const sendMail = require('../utils/mail');

// const register = async (req, res) => {
//   const { name, email, password } = req.body;
//   const user = await User.create({ name, email, password });
//   res.status(201).json({ id: user.id, name: user.name, email: user.email });
// };

// const login = async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ where: { email } });
//   if (!user || !(await user.comparePassword(password))) {
//     return res.status(401).json({ message: 'Invalid credentials' });
//   }
//   const accessToken = jwt.generateAccessToken(user.id);
//   const refreshToken = jwt.generateRefreshToken(user.id);
//   await RefreshToken.create({ token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
//   res.json({ accessToken, refreshToken, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
// };

// const refresh = async (req, res) => {
//   const { refreshToken } = req.body;
//   if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });
//   try {
//     const decoded = jwt.verifyRefreshToken(refreshToken);
//     const stored = await RefreshToken.findOne({ where: { token: refreshToken } });
//     if (!stored || stored.expiresAt < new Date()) {
//       return res.status(403).json({ message: 'Invalid refresh token' });
//     }
//     const accessToken = jwt.generateAccessToken(decoded.userId);
//     res.json({ accessToken });
//   } catch {
//     res.status(403).json({ message: 'Invalid refresh token' });
//   }
// };

// const logout = async (req, res) => {
//   await RefreshToken.destroy({ where: { userId: req.user.userId } });
//   res.json({ message: 'Logged out' });
// };

// const forgotPassword = async (req, res) => {
//   const { email } = req.body;
//   const user = await User.findOne({ where: { email } });
//   if (!user) return res.status(404).json({ message: 'User not found' });
//   const resetToken = jwt.generateAccessToken(user.id);
//   const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
//   await sendMail({
//     to: user.email,
//     subject: 'Password Reset',
//     html: `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`,
//   });
//   res.json({ message: 'Reset email sent' });
// };

// const resetPassword = async (req, res) => {
//   const { token, password } = req.body;
//   try {
//     const decoded = jwt.verifyAccessToken(token);
//     const user = await User.findByPk(decoded.userId);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     user.password = password;
//     await user.save();
//     res.json({ message: 'Password reset successful' });
//   } catch {
//     res.status(403).json({ message: 'Invalid or expired token' });
//   }
// };

// module.exports = { register, login, refresh, logout, forgotPassword, resetPassword };


const bcrypt = require("bcryptjs");
const User = require("../models/User");
// const {
//   generateVerificationToken,
// } = require("../utils/jwt");

const {
  sendVerificationEmail,
  sendResetPasswordEmail,
} = require("./email.service");

const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generatePasswordResetToken,
  verifyPasswordResetToken,
  generateEmailVerificationToken,
} = require("../utils/jwt");

const RefreshToken = require("../models/RefreshToken");


const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check existing user
  const existingUser = await User.findOne({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = generateEmailVerificationToken(user);

  await sendVerificationEmail(user.email, token);

  return user;
};


const loginUser = async ({ email, password }) => {

  const user = await User.findOne({
    where: { email }
  });

  console.log("user- >", user)
  if (!user) {
    throw new Error("Invalid Credentials -email");
  }

  const match = await bcrypt.compare(
    password,
    user.password
  );

  if (!match) {
    throw new Error("Invalid Credentials -passwaord");
  }

  if (!user.isVerified) {
    throw new Error("Please verify your email");
  }

  const accessToken =
    generateAccessToken(user);

  const refreshToken =
    generateRefreshToken(user);

  await RefreshToken.create({

    userId: user.id,

    token: refreshToken,

    expiresAt: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    )

  });

  return {
    accessToken,
    refreshToken,
    user
  };

}

const refreshAccessToken = async (refreshToken) => {

  if (!refreshToken) {
    throw new Error("Refresh Token Required");
  }

  // Verify JWT
  const decoded = verifyRefreshToken(refreshToken);

  // Find token in DB
  const tokenRecord = await RefreshToken.findOne({
    where: {
      token: refreshToken
    }
  });

  if (!tokenRecord) {
    throw new Error("Invalid Refresh Token");
  }

  // Find User
  const user = await User.findByPk(decoded.id);

  if (!user) {
    throw new Error("User Not Found");
  }

  // Generate new access token
  const accessToken = generateAccessToken(user);

  return accessToken;
};


const logoutUser = async (refreshToken) => {

  const deleted = await RefreshToken.destroy({
    where: {
      token: refreshToken
    }
  });

  if (!deleted) {
    throw new Error("Refresh Token Not Found");
  }
  return true;

};

const forgotPassword = async (email) => {

  const user = await User.findOne({
    where: { email }
  });

  // Don't reveal whether the email exists
  if (!user) {
    return;
  }

  const token = generatePasswordResetToken(user);

  await sendResetPasswordEmail(
    user.email,
    token
  );

};

const resetPassword = async ({ token, password }) => {

  // Verify JWT
  const decoded = verifyPasswordResetToken(token);

  // Find User
  const user = await User.findByPk(decoded.id);

  if (!user) {
    throw new Error("User not found");
  }

  // Hash new password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Update password
  user.password = hashedPassword;

  await user.save();

  // Delete all refresh tokens
  await RefreshToken.destroy({
    where: {
      userId: user.id,
    },
  });

  return true;
};

module.exports = {
  registerUser, loginUser, refreshAccessToken, logoutUser, forgotPassword, resetPassword
};