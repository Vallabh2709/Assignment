const express = require("express");
const router = express.Router();

const ownerController = require("../controllers/owner.controller");

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("STORE_OWNER"),
  ownerController.getDashboard
);

router.put(
  "/change-password",
  authMiddleware,
  roleMiddleware(
    "STORE_OWNER"
  ),
  ownerController.updatePassword
);

module.exports = router;