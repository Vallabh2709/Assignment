const express = require("express");
const router = express.Router();

const authController =
  require("../controllers/auth.controller");

const {
  registerValidator,
  loginValidator,
} = require("../validators/auth.validator");

const validate =
  require("../middlewares/validate.middleware");

const authMiddleware =
  require("../middlewares/auth.middleware");

const {
  changePasswordValidator,
} = require("../validators/password.validator");

router.post(
  "/register",
  registerValidator,
  validate,
  authController.register
);

router.post(
  "/login",
  loginValidator,
  validate,
  authController.login
);

router.put(
  "/change-password",
  authMiddleware,
  changePasswordValidator,
  validate,
  authController.changePassword
);

module.exports = router;