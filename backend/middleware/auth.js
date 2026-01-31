const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/jwtSecret');

//meriksa header Authorization: Bearer <token> dan memverifikasi token JWT.
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token required' });


    jwt.verify(token, jwtSecret, (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });
        req.user = user; 
        next();
    });
};

//middleware factory untuk memeriksa req.user.role.
function authorizeRole(role) {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
        if (req.user.role !== role) return res.status(403).json({ message: 'Forbidden: wrong role' });
        next();
    };
}


module.exports = { authenticateToken, authorizeRole };