const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');


const authRoutes = require('./routes/auth');
const krlRoutes = require('./routes/krl');
const reportRoutes = require('./routes/reports');


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());


app.use('/api/auth', authRoutes);
app.use('/api/krl', krlRoutes);
app.use('/api/reports', reportRoutes);


app.get('/', (req, res) => res.json({ msg: 'backend running' }));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));