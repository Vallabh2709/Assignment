const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async ({
  name,
  email,
  password,
  address,
}) => {
  const [existingUser] =
    await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

  if (existingUser.length > 0) {
    throw new Error(
      "Email already exists"
    );
  }

  const hashedPassword =
    await bcrypt.hash(
      password,
      10
    );

  const [result] =
    await db.query(
      `
      INSERT INTO users
      (name, email, password, address, role)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        name,
        email,
        hashedPassword,
        address,
        "USER",
      ]
    );

  return {
    id: result.insertId,
    name,
    email,
    address,
    role: "USER",
  };
};

const loginUser = async ({
  email,
  password,
}) => {
  const [users] =
    await db.query(
      `
      SELECT
        id,
        name,
        email,
        password,
        role
      FROM users
      WHERE email = ?
      `,
      [email]
    );

  if (users.length === 0) {
    throw new Error(
      "Invalid email or password"
    );
  }

  const user = users[0];

  const isPasswordMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isPasswordMatch) {
    throw new Error(
      "Invalid email or password"
    );
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn:
        process.env.JWT_EXPIRES_IN,
    }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const [users] =
    await db.query(
      `
      SELECT password
      FROM users
      WHERE id = ?
      `,
      [userId]
    );

  if (users.length === 0) {
    throw new Error(
      "User not found"
    );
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
      userId,
    ]
  );

  return "Password updated successfully";
};

module.exports = {
  registerUser,
  loginUser,
  changePassword,
};