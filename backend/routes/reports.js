//crud reports dengan otorisasi role admin buat list, approve, reject.

const express = require('express');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const { createReport, getReportsAll, getReportById, updateReportStatus } = require('../models/reportModel');
const { getKrlById, updateKrl } = require('../models/krlmodel');


const router = express.Router();


// User: create report
router.post('/', authenticateToken, async (req, res) => {
    try {
    const { krl_id, field_name, new_value } = req.body;
    if (!krl_id || !field_name) return res.status(400).json({ message: 'krl_id and field_name required' });


    const krl = await getKrlById(krl_id);
    if (!krl) return res.status(404).json({ message: 'krl not found' });


    const old_value = krl[field_name] == null ? '' : String(krl[field_name]);
    const id = await createReport({ user_id: req.user.id, krl_id, field_name, old_value, new_value });
    res.json({ message: 'report submitted', id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'server error' });
    }
});


// Admin: list reports
router.get('/', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
    const rows = await getReportsAll();
    res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'server error' });
    }
});


// Admin: approve sebuah report
router.post('/:id/approve', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
        const reportId = req.params.id;
        const report = await getReportById(reportId);
        if (!report) return res.status(404).json({ message: 'report not found' });
        if (report.status !== 'pending') return res.status(400).json({ message: 'report already reviewed' });

// Admin: Menolak sebuah report
router.post('/:id/reject', authenticateToken, authorizeRole('admin'), async (req, res) => {
    try {
        const reportId = req.params.id;
        const report = await getReportById(reportId);
        if (!report) return res.status(404).json({ message: 'report not found' });
        if (report.status !== 'pending') return res.status(400).json({ message: 'report already reviewed' });

        await updateReportStatus(reportId, 'rejected', req.user.id, req.body.comments || null);
        res.json({ message: 'report rejected' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'server error' });
    }
});


// update krl
        const fields = {};
        fields[report.field_name] = report.new_value;
        await updateKrl(report.krl_id, fields);


// update report
        await updateReportStatus(reportId, 'approved', req.user.id, req.body.comments || null);


        res.json({ message: 'report approved and krl updated' });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'server error' });
        }
});


module.exports = router;