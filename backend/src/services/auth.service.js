const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

async function getAll() {
  const result = await db.query(
    "SELECT id, email FROM users"
  );

  return result.rows;
}

async function refresh(req, res) {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ error: "No refresh token" });
  }

  try {
    const user = jwt.verify(refreshToken, process.env.JWT_SECRET);

    const result = await db.query(
      `SELECT * FROM refresh_tokens
      WHERE user_id = $1
      AND token = $2
      AND expires_at > NOW()`,
      [user.id, refreshToken]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ error: "Invalid refresh token" });
    }

    const newAccessToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });

  } catch (err) {
    res.status(403).json({ error: "Expired or invalid token" });
  }
};

async function getRefreshToken() {
  const result = await db.query(
    "SELECT * FROM refresh_tokens"
  );

  return result.rows;
}

module.exports = {
    getAll,
    refresh,
    getRefreshToken
};