const db = require('../db');
const bcrypt = require('bcrypt');

SALT_ROUNDS = 10;

const getAllUsers = async () => {
    const result = await db.query('SELECT * FROM users ORDER BY id ASC');
    return result.rows;
}

const getUserById = async (id) => {
    const result = await db.query(
        `SELECT * FROM users
        WHERE id = $1`,
        [id]
    );
    return result.rows[0] || null;
}

const createUser = async (data) => {
    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

    const result = await db.query(
        `INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email`,
        [data.name, data.email, hashedPassword]
    );
    return result.rows[0];
}

const updateUser = async (id, data) => {
    const result = await db.query(
        `UPDATE users
        SET name = COALESCE($1, name),
            email = COALESCE($2, email)
        WHERE id = $3
        RETURNING *`,
        [data.name, data.email, id]
    );
    return result.rows[0] || null;
}

const deleteUser = async (id) => {
  const result = await db.query(
    'DELETE FROM users WHERE id = $1 RETURNING *',
    [id]
  );

  return result.rowCount > 0;
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
}