const { body } = require("express-validator");

const createUserValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 15, max: 60 })
    .withMessage("Name must be between 10 and 60 characters"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Invalid email"),

  body("password")
    .isLength({ min: 5, max: 16 })
    .withMessage("Password must be between  5 and 16 characters")
    .matches(/[A-Z]/)
    .withMessage("Password must contain an uppercase letter")
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage("Password must contain a special character"),

  body("address")
    .trim()
    .isLength({ max: 400 })
    .withMessage("Address cannot exceed 400 characters"),

  body("role")
    .isIn(["ADMIN", "USER", "STORE_OWNER"])
    .withMessage("Invalid role"),
];

module.exports = {
  createUserValidator,
};