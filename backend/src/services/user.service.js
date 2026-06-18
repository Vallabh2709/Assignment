const db = require("../config/db");

const getStores = async (userId) => {
  const [stores] = await db.query(
    `
    SELECT
      s.id,
      s.name,
      s.address,

      ROUND(AVG(r.rating),1) AS overall_rating,

      (
        SELECT rating
        FROM ratings
        WHERE user_id = ?
        AND store_id = s.id
      ) AS my_rating

    FROM stores s

    LEFT JOIN ratings r
      ON s.id = r.store_id

    GROUP BY s.id
    `,
    [userId]
  );

  return stores;
};


const submitRating = async (
  userId,
  storeId,
  rating
) => {

  const [existingRating] = await db.query(
    `
      SELECT id
      FROM ratings
      WHERE user_id = ?
      AND store_id = ?
    `,
    [userId, storeId]
  );

  if (existingRating.length > 0) {

    await db.query(
      `
        UPDATE ratings
        SET rating = ?
        WHERE user_id = ?
        AND store_id = ?
      `,
      [rating, userId, storeId]
    );

    return "Rating updated successfully";
  }

  await db.query(
    `
      INSERT INTO ratings
      (user_id, store_id, rating)
      VALUES (?, ?, ?)
    `,
    [userId, storeId, rating]
  );

  return "Rating submitted successfully";
};

module.exports = {
  getStores,
  submitRating,
};