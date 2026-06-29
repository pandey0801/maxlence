
const userService = require("../services/user.service");

const getAllUsers = async (req, res) => {

  try {

    const {

      page = 1,

      limit = 10,

      search = ""

    } = req.query;

    const result = await userService.getAllUsers(

      page,

      limit,

      search

    );

    return res.json({

      success: true,

      ...result

    });

  } catch (err) {

    return res.status(500).json({

      success: false,

      message: err.message

    });

  }

};

const deleteUser = async (req, res) => {

  try {

    await userService.deleteUser(

      req.params.id

    );

    return res.json({

      success: true,

      message: "User Deleted Successfully"

    });

  } catch (err) {

    return res.status(404).json({

      success: false,

      message: err.message

    });

  }

};

const updateProfile = async (req, res) => {

  try {

    const user = await userService.updateProfile(

      req.user.id,

      req.body

    );

    return res.json({

      success: true,

      data: user

    });

  } catch (err) {

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

};

module.exports = {
  getAllUsers, deleteUser, updateProfile
};

