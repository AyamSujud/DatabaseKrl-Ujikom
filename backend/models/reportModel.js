const db = require('../config/db');


async function createReport({ user_id, krl_id, field_name, old_value, new_value }) {
    const [res] = await db.query(
        'INSERT INTO reports (user_id, krl_id, field_name, old_value, new_value) VALUES (?, ?, ?, ?, ?)',
        [user_id, krl_id, field_name, old_value, new_value]
    );
    return res.insertId;
}


async function getReportsAll() {
    const [rows] = await db.query('SELECT r.*, u.username, k.kode, k.nama FROM reports r JOIN users u ON r.user_id = u.id JOIN krl k ON r.krl_id = k.id ORDER BY r.created_at DESC');
    return rows;
}


async function getReportById(id) {
    const [rows] = await db.query('SELECT * FROM reports WHERE id = ?', [id]);
    return rows[0];
}


async function updateReportStatus(id, status, reviewerId, comments = null) {
    await db.query('UPDATE reports SET status = ?, reviewed_by = ?, reviewed_at = NOW(), comments = ? WHERE id = ?', [status, reviewerId, comments, id]);
}


module.exports = { createReport, getReportsAll, getReportById, updateReportStatus };