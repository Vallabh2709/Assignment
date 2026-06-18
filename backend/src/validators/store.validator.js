const { body } = require("express-validator");

const createStoreValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Store name is required"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Invalid store email"),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required")
    .isLength({ max: 400 })
    .withMessage("Address cannot exceed 400 characters"),

  body("owner_id")
    .isInt({ min: 1 })
    .withMessage("Valid owner_id is required"),
];

module.exports = {
  createStoreValidator,
};