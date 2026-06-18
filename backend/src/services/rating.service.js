const db = require("../config/db");

const createRating = async (userId, storeId, rating) => {
  const [existingRating] = await db.query(
    `SELECT id
     FROM ratings
     WHERE user_id = ? AND store_id = ?`,
    [userId, storeId]
  );

  if (existingRating.length > 0) {
    throw new Error(
      "You have already rated this store. Use update rating."
    );
  }

  const [store] = await db.query(
    "SELECT id FROM stores WHERE id = ?",
    [storeId]
  );

  if (store.length === 0) {
    throw new Error("Store not found");
  }

  const [result] = await db.query(
    `INSERT INTO ratings
     (user_id, store_id, rating)
     VALUES (?, ?, ?)`,
    [userId, storeId, rating]
  );

  return {
    id: result.insertId,
    user_id: userId,
    store_id: storeId,
    rating,
  };
};

const updateRating = async (userId, storeId, rating) => {
  const [existingRating] = await db.query(
    `SELECT id
     FROM ratings
     WHERE user_id = ? AND store_id = ?`,
    [userId, storeId]
  );

  if (existingRating.length === 0) {
    throw new Error("Rating not found");
  }

  await db.query(
    `UPDATE ratings
     SET rating = ?
     WHERE user_id = ? AND store_id = ?`,
    [rating, userId, storeId]
  );

  return {
    user_id: userId,
    store_id: storeId,
    rating,
  };
};

module.exports = {
  createRating,
  updateRating,
};