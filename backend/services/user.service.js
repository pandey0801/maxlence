const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const { verifyRefreshToken, generateAccessToken, generateRefreshToken } = require('../utils/jwt');
const { Op } = require('sequelize');

const getProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: { exclude: ['password'] },
  });
  res.json(user);
};

const updateProfile = async (userId, body) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (body?.name) {
    user.name = body.name;
  }

  if (body?.email) {
    user.email = body.email;
  }

  await user.save();
  return user;
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findByPk(req.user.userId);
  if (!user || !(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ message: 'Current password is incorrect' });
  }
  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password changed successfully' });
};

const getAllUsers = async (
  page = 1,
  limit = 10,
  search = ''
) => {
  const offset = (page - 1) * limit;
  const whereClause = {};

  if (search) {
    whereClause[Op.or] = [
      {
        name: {
          [Op.like]: `%${search}%`
        }
      },
      {
        email: {
          [Op.like]: `%${search}%`
        }
      }
    ];
  }

  const { count, rows } = await User.findAndCountAll({
    where: whereClause,
    attributes: {
      exclude: ['password']
    },
    limit: Number(limit),
    offset: Number(offset),
    order: [
      ['createdAt', 'DESC']
    ]
  });

  return {
    totalUsers: count,
    totalPages: Math.ceil(count / limit),
    currentPage: Number(page),
    users: rows
  };
};

const deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) {
    throw new Error('User not found');
  }
  await user.destroy();
  return true;
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new Error('Refresh Token Required');
  }

  const decoded = verifyRefreshToken(refreshToken);

  const tokenRecord = await RefreshToken.findOne({
    where: {
      token: refreshToken
    }
  });

  if (!tokenRecord) {
    throw new Error('Invalid Refresh Token');
  }

  const user = await User.findByPk(decoded.id);

  if (!user) {
    throw new Error('User Not Found');
  }

  const accessToken = generateAccessToken(user);
  return accessToken;
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  deleteUser,
  refreshAccessToken,
};
