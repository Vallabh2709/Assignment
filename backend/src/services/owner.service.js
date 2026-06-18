const db = require("../config/db");

const getOwnerDashboard = async (ownerId) => {
  const [stores] = await db.query(
    `
    SELECT
      id,
      name,
      email,
      address
    FROM stores
    WHERE owner_id = ?
    `,
    [ownerId]
  );

  if (stores.length === 0) {
    throw new Error("No store assigned");
  }

  const store = stores[0];
  const storeId = store.id;

  const [[averageRating]] = await db.query(
    `
    SELECT
      ROUND(AVG(rating), 1) AS average_rating
    FROM ratings
    WHERE store_id = ?
    `,
    [storeId]
  );

  const [ratings] = await db.query(
    `
    SELECT
      u.id,
      u.name,
      u.email,
      r.rating
    FROM ratings r
    JOIN users u
      ON r.user_id = u.id
    WHERE r.store_id = ?
    `,
    [storeId]
  );

  return {
    store,
    averageRating:
      averageRating.average_rating || 0,
    ratings,
  };
};

const bcrypt = require("bcrypt");

const updatePassword = async (
  ownerId,
  currentPassword,
  newPassword
) => {
  const [users] = await db.query(
    `
    SELECT id,password
    FROM users
    WHERE id = ?
    `,
    [ownerId]
  );

  if (users.length === 0) {
    throw new Error("User not found");
  }

  const user = users[0];

  const isMatch =
    await bcrypt.compare(
      currentPassword,
      user.password
    );

  if (!isMatch) {
    throw new Error(
      "Current password is incorrect"
    );
  }

  const hashedPassword =
    await bcrypt.hash(
      newPassword,
      10
    );

  await db.query(
    `
    UPDATE users
    SET password = ?
    WHERE id = ?
    `,
    [
      hashedPassword,
      ownerId,
    ]
  );

  return "Password updated successfully";
};

module.exports = {
  getOwnerDashboard,
  updatePassword,
  
};