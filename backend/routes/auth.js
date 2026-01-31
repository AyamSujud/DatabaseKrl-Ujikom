//Route auth: register & login.

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {jwtSecret} = require('../config/jwtSecret')
const { findUserByUsername, createUser } = require('../models/userModel');


const router = express.Router();


// Register akun baru
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: 'username and password required' });


        const existing = await findUserByUsername(username);
        if (existing) return res.status(400).json({ message: 'username already taken' });


        const hash = await bcrypt.hash(password, 10);
        const user = await createUser(username, hash, 'user');
        res.json({ message: 'registered', user });
    } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
    }
});


// Login akun
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: 'username and password required' });


        const user = await findUserByUsername(username);
        if (!user) return res.status(400).json({ message: 'invalid credentials' });


        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'invalid credentials' });


        const payload = { id: user.id, username: user.username, role: user.role };
        const token = jwt.sign(payload, jwtSecret, { expiresIn: '8h' });


        res.json({ token, user: payload });
    } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'server error' });
    }
});


module.exports = router;