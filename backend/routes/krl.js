//Crud Data KRL dengan otorisasi role admin buat create, update, delete.
const express = require('express');
const db = require('../config/db');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const { getKrlBySF, getKrlById, createKrl, updateKrl, deleteKrl } = require('../models/krlmodel');


// Get list KRL by sf 
router.get('/', async (req, res) => {
    try {
        const sf = req.query.sf;
        if (!sf) return res.status(400).json({ message: 'sf query required e.g. ?sf=SF8' });
        const rows = await getKrlBySF(sf);
        res.json(rows);
    } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'server error' });
    }
});


// Get by id
router.get('/:id', async (req, res) => {
    try {
        const row = await getKrlById(req.params.id);
        if (!row) return res.status(404).json({ message: 'not found' });
        res.json(row);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'server error' });
    }
});


// Admin: create
router.post('/', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    console.log('Data diterima dari frontend:', req.body);

    const {
      sf,
      kode,
      no_rangkaian,
      car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
      depo,
      nama,
      info
    } = req.body;

    if (!sf || !kode)
      return res.status(400).json({ message: 'sf and kode required' });

    const id = await createKrl({
      sf,
      kode,
      no_rangkaian,
      car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
      depo,
      nama,
      info
    });

    console.log('Data tersimpan dengan ID:', id);
    res.json({ message: 'created', id });
  } catch (err) {
    console.error('ERROR saat tambah KRL:', err); // ⬅menampilkan detail error dari sql
    res.status(500).json({ message: 'server error', error: err.message });
  }
});




// Admin: update
router.put('/:id', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const {
      sf,
      kode,
      no_rangkaian,
      car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
      depo,
      nama,
      info
    } = req.body;

    const sql = `
      UPDATE krl SET
        sf = ?, kode = ?, no_rangkaian = ?,
        car1 = ?, car2 = ?, car3 = ?, car4 = ?, car5 = ?, car6 = ?, car7 = ?, car8 = ?, car9 = ?, car10 = ?, car11 = ?, car12 = ?,
        depo = ?, nama = ?, info = ?
      WHERE id = ?
    `;

    const values = [
      sf,
      kode,
      no_rangkaian,
      car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12,
      depo,
      nama,
      info,
      req.params.id
    ];

    await db.query(sql, values);
    res.json({ message: 'updated' });
  } catch (err) {
    console.error('ERROR saat update KRL:', err);
    res.status(500).json({ message: 'server error', error: err.message });
  }
});


// Admin: delete
router.delete('/:id', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
    await deleteKrl(req.params.id);
    res.json({ message: 'deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'server error' });
    }
});


module.exports = router;