const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/applications', require('./routes/applications'));

app.get('/', (req, res) => res.json({ message: 'CareerConnect API running' }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = 'mongodb://careerconnect:careerconnect123@ac-dtlpdnh-shard-00-00.38pjm1j.mongodb.net:27017,ac-dtlpdnh-shard-00-01.38pjm1j.mongodb.net:27017,ac-dtlpdnh-shard-00-02.38pjm1j.mongodb.net:27017/careerconnect?ssl=true&replicaSet=atlas-zlycna-shard-0&authSource=admin&appName=Cluster0';

mongoose
  .connect(MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
    family: 4
  })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));