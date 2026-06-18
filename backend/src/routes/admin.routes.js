const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

const {
  createUserValidator,
} = require("../validators/user.validator");

const validate = require("../middlewares/validate.middleware");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getDashboard
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getUsers
);

router.post(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createUserValidator,
  validate,
  adminController.createUser
);

// Add stores route here
router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getStores
);

module.exports = router;