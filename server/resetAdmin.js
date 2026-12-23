// Use: node resetAdmin.js [email] [password]
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
(async () => {
  const email = (process.argv[2] || process.env.ADMIN_EMAIL || 'admin@portfolio.com').toLowerCase();
  const password = process.argv[3] || process.env.ADMIN_PASSWORD || 'Admin@12345';
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio');
    const hash = await bcrypt.hash(password, 10);
    const a = await Admin.findOne({ email });
    if (a) { a.password = hash; await a.save(); console.log('Admin password reset ho gaya:', email); }
    else { await Admin.create({ name: 'Admin', email, password: hash }); console.log('Naya admin ban gaya:', email); }
    console.log('Database:', mongoose.connection.name);
  } catch (e) { console.error('Fail:', e.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
