const express = require("express");
const router = express.Router();

const ratingController = require("../controllers/rating.controller");

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

const {
  ratingValidator,
} = require("../validators/rating.validator");

const validate = require("../middlewares/validate.middleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("USER"),
  ratingValidator,
  validate,
  ratingController.createRating
);

router.put(
  "/:storeId",
  authMiddleware,
  roleMiddleware("USER"),
  ratingController.updateRating
);

module.exports = router;