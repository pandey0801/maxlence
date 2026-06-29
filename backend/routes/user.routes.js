const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const userController = require("../controllers/user.controller");

const authorize =
  require("../middleware/role.middleware");
const { updateProfileValidation, validate } = require("../validators/user.validator");

// Get All Users
router.get(
  "/",
  authMiddleware,
  userController.getAllUsers
);

// My Profile
router.get(
  "/profile",
  authMiddleware,
  (req, res) => {

    return res.json({
      success: true,
      user: req.user
    });

  }
);



router.delete(
  "/:id",
  authMiddleware,
  authorize("admin"),
  userController.deleteUser
);



router.put(

  "/profile",
  authMiddleware,
  updateProfileValidation,
  validate,
  userController.updateProfile

);

module.exports = router;