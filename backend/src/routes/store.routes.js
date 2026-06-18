const express = require("express");
const router = express.Router();

const storeController =
  require("../controllers/store.controller");

const authMiddleware =
  require("../middlewares/auth.middleware");

const roleMiddleware =
  require("../middlewares/role.middleware");

const {
  createStoreValidator,
} = require("../validators/store.validator");

const validate =
  require("../middlewares/validate.middleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createStoreValidator,
  validate,
  storeController.createStore
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  storeController.getStores
);

router.get(
  "/user",
  authMiddleware,
  roleMiddleware("USER"),
  storeController.getStoresForUser
);

router.get(
  "/search",
  authMiddleware,
  roleMiddleware("USER"),
  storeController.searchStores
);

module.exports = router;