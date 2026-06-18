const db = require("../config/db");

const createStore = async ({
  name,
  email,
  address,
  owner_id,
}) => {
  const [existingStore] = await db.query(
    "SELECT id FROM stores WHERE email = ?",
    [email]
  );

  if (existingStore.length > 0) {
    throw new Error("Store email already exists");
  }

  const [owner] = await db.query(
    "SELECT id, role FROM users WHERE id = ?",
    [owner_id]
  );

  if (owner.length === 0) {
    throw new Error("Store owner not found");
  }

  if (owner[0].role !== "STORE_OWNER") {
    throw new Error("Selected user is not a store owner");
  }

  const [result] = await db.query(
    `INSERT INTO stores
     (name, email, address, owner_id)
     VALUES (?, ?, ?, ?)`,
    [name, email, address, owner_id]
  );

  return {
    id: result.insertId,
    name,
    email,
    address,
    owner_id,
  };
};

const getStores = async () => {
  const [stores] = await db.query(`
    SELECT
      s.id,
      s.name,
      s.email,
      s.address,
      s.owner_id,
      u.name AS owner_name
    FROM stores s
    JOIN users u
      ON s.owner_id = u.id
    ORDER BY s.id DESC
  `);

  return stores;
};


const getStoresForUser = async (userId) => {
  const [stores] = await db.query(
    `
    SELECT
      s.id,
      s.name,
      s.address,

      ROUND(AVG(r.rating), 1) AS overall_rating,

      (
        SELECT rating
        FROM ratings
        WHERE user_id = ?
        AND store_id = s.id
      ) AS user_rating

    FROM stores s

    LEFT JOIN ratings r
      ON s.id = r.store_id

    GROUP BY s.id
    ORDER BY s.name ASC
    `,
    [userId]
  );

  return stores;
};




const searchStores = async (keyword, userId) => {
  const searchTerm = `%${keyword}%`;

  const [stores] = await db.query(
    `
    SELECT
      s.id,
      s.name,
      s.address,

      ROUND(AVG(r.rating), 1) AS overall_rating,

      (
        SELECT rating
        FROM ratings
        WHERE user_id = ?
        AND store_id = s.id
      ) AS user_rating

    FROM stores s

    LEFT JOIN ratings r
      ON s.id = r.store_id

    WHERE
      s.name LIKE ?
      OR s.address LIKE ?

    GROUP BY s.id
    ORDER BY s.name ASC
    `,
    [userId, searchTerm, searchTerm]
  );

  return stores;
};

module.exports = {
  createStore,
  getStores,
  getStoresForUser,
  searchStores,
};