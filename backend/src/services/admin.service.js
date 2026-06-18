const db = require("../config/db");

const getDashboardStats = async () => {
  const [[userResult]] = await db.query(
    "SELECT COUNT(*) AS totalUsers FROM users"
  );

  const [[storeResult]] = await db.query(
    "SELECT COUNT(*) AS totalStores FROM stores"
  );

  const [[ratingResult]] = await db.query(
    "SELECT COUNT(*) AS totalRatings FROM ratings"
  );

  return {
    totalUsers: userResult.totalUsers,
    totalStores: storeResult.totalStores,
    totalRatings: ratingResult.totalRatings,
  };
};

module.exports = {
  getDashboardStats,
};
const bcrypt = require("bcrypt");

const createUser = async ({
  name,
  email,
  password,
  address,
  role,
}) => {
  const [existingUser] = await db.query(
    "SELECT id FROM users WHERE email = ?",
    [email]
  );

  if (existingUser.length > 0) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const [result] = await db.query(
    `INSERT INTO users
     (name, email, password, address, role)
     VALUES (?, ?, ?, ?, ?)`,
    [name, email, hashedPassword, address, role]
  );

  return {
    id: result.insertId,
    name,
    email,
    address,
    role,
  };
};

const getUsers = async (sortBy = "id", order = "DESC") => {
  const allowedColumns = [
    "id",
    "name",
    "email",
    "role",
    "created_at",
  ];

  if (!allowedColumns.includes(sortBy)) {
    sortBy = "id";
  }

  order = order.toUpperCase() === "ASC" ? "ASC" : "DESC";

  const [users] = await db.query(`
    SELECT
      id,
      name,
      email,
      address,
      role,
      created_at
    FROM users
    ORDER BY ${sortBy} ${order}
  `);

  return users;
};
const getStores = async () => {
  const [stores] = await db.query(`
    SELECT
      s.id,
      s.name,
      s.email,
      s.address,
      u.name AS owner_name
    FROM stores s
    LEFT JOIN users u
      ON s.owner_id = u.id
    ORDER BY s.id DESC
  `);

  return stores;
};
module.exports = {
  getDashboardStats,
  createUser,
  getUsers,
  getStores,
};