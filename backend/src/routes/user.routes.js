const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("USER"),
  userController.getStores
);

router.post(
  "/ratings",
  authMiddleware,
  roleMiddleware("USER"),
  userController.submitRating
);

module.exports = router;