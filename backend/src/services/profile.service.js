const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const login = async (email, password) => {
  const result = await db.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error("User not found");
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    throw new Error("Invalid password");
  }

  const accessToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1m" }
  );

  const refreshToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "5m" }
  );

  await db.query(
    `INSERT INTO refresh_tokens (user_id, token, expires_at)
     VALUES ($1, $2, NOW() + interval '5 minutes')`,
    [user.id, refreshToken]
  );

  return ({ accessToken: accessToken, refreshToken: refreshToken });
};

module.exports = {
    login
};