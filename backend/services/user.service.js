const User = require('../models/User');

const getProfile = async (req, res) => {
  const user = await User.findByPk(req.user.userId, {
    attributes: { exclude: ['password'] },
  });
  res.json(user);
};

const updateProfile = async (req, res) => {
  const user = await User.findByPk(req.user.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { name, email } = req.body;
  user.name = name || user.name;
  user.email = email || user.email;
  await user.save();
  res.json({ id: user.id, name: user.name, email: user.email });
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

const getAllUsers = async (req, res) => {
  const users = await User.findAll({
    attributes: { exclude: ['password'] },
    limit: parseInt(req.query.limit) || 50,
    offset: parseInt(req.query.offset) || 0,
  });
  res.json(users);
};

const deleteUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.destroy();
  res.json({ message: 'User deleted' });
};

module.exports = { getProfile, updateProfile, changePassword, getAllUsers, deleteUser };


