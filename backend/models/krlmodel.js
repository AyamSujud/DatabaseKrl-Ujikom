const db = require('../config/db');


async function getKrlBySF(sf) {
    const [rows] = await db.query('SELECT * FROM krl WHERE sf = ? ORDER BY id', [sf]);
    return rows;
}


async function getKrlById(id) {
    const [rows] = await db.query('SELECT * FROM krl WHERE id = ?', [id]);
    return rows[0];
}


async function createKrl({
  sf,
  kode,
  no_rangkaian,
  car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
  depo,
  nama,
  info
}) {
  const sql = `
    INSERT INTO krl (
      sf, kode, no_rangkaian,
      car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
      depo, nama, info
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? )
  `;

  const values = [
    sf,
    kode,
    no_rangkaian,
    car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
    depo,
    nama,
    info,
  ];

  const [res] = await db.query(sql, values);
  return res.insertId;
}



async function updateKrl(id, fields) {
    const sets = [];
    const values = [];
    Object.keys(fields).forEach(k => {
        sets.push(`${k} = ?`);
        values.push(fields[k]);
    });
    if (sets.length === 0) return;
    values.push(id);
    const sql = `UPDATE krl SET ${sets.join(', ')} WHERE id = ?`;
    await db.query(sql, values);
}


async function deleteKrl(id) {
    await db.query('DELETE FROM krl WHERE id = ?', [id]);
}


module.exports = { getKrlBySF, getKrlById, createKrl, updateKrl, deleteKrl };