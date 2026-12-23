const path = require('path');
const fs = require('fs');
// .env hamesha server folder se padhi jaati hai, chahe command kahin se chalao
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
const PORT = process.env.PORT || 5000;
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'dev_only_secret_change_me';
  console.warn('JWT_SECRET .env me nahi mila. Abhi ke liye default use ho raha hai, .env me apna secret daalo.');
}

const app = express();
app.set('etag', false);
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff'),
}));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', require('./routes/public'));
app.use('/api', (req, res) => res.status(404).json({ message: 'Route nahi mila' }));
app.use((err, req, res, next) => { // eslint-disable-line
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

console.log(require('./utils/storage').cloudConfig() ? 'Uploads: Cloudinary (permanent)' : 'Uploads: local disk (free hosting par temporary hoti hai, Cloudinary set karo)');

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server chal raha hai: http://localhost:${PORT}`));
  })
  .catch((e) => { console.error('MongoDB connection fail:', e.message); process.exit(1); });
