const {
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  deleteUser,
} = require('../services/user.service');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const getProfileController = async (req, res) => {
  const user = await getProfile(req, res);
};

const updateProfileController = async (req, res) => {
  const user = await updateProfile(req, res);
};

const changePasswordController = async (req, res) => {
  await changePassword(req, res);
};

const getAllUsersController = async (req, res) => {
  const users = await getAllUsers(req, res);
};

const deleteUserController = async (req, res) => {
  await deleteUser(req, res);
};

module.exports = {
  getProfileController,
  updateProfileController,
  changePasswordController,
  getAllUsersController,
  deleteUserController,
};
