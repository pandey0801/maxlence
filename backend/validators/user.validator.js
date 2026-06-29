const { body, validationResult } = require("express-validator");

const updateProfileValidation = [

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")

];

const validate = (req, res, next) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) {

    return res.status(400).json({

      success: false,

      errors: errors.array()

    });

  }

  next();

};

module.exports = {

  updateProfileValidation,

  validate

};