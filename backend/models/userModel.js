const db = require('../config/db');


async function findUserByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
}


async function findUserById(id) {
    const [rows] = await db.query('SELECT id, username, role FROM users WHERE id = ?', [id]);
    return rows[0];
}


async function createUser(username, passwordHash, role = 'user') {
    const [result] = await db.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, passwordHash, role]);
    return { id: result.insertId, username, role };
}


module.exports = { findUserByUsername, findUserById, createUser };