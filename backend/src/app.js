const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");


const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Store Rating API Running",
  });
});

app.use("/api/auth", authRoutes);

module.exports = app;
const authMiddleware = require("./middlewares/auth.middleware");

app.get(
  "/api/protected",
  authMiddleware,
  (req, res) => {
    res.json({
      success: true,
      message: "Protected route accessed",
      user: req.user,
    });
  }
);

const roleMiddleware = require("./middlewares/role.middleware");

app.get(
  "/api/admin-test",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);
const adminRoutes = require("./routes/admin.routes");

app.use("/api/admin", adminRoutes);
const storeRoutes = require("./routes/store.routes");

app.use("/api/stores", storeRoutes);

const ratingRoutes = require("./routes/rating.routes");

app.use("/api/ratings", ratingRoutes);

const ownerRoutes = require("./routes/owner.routes");

app.use("/api/owner", ownerRoutes);

const userRoutes = require("./routes/user.routes");
app.use("/api/user", userRoutes);