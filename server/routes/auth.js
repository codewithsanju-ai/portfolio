const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');

const tries = new Map(); // ip -> {n, t}
function limited(ip) {
  const now = Date.now();
  const e = tries.get(ip);
  if (!e || now - e.t > 15 * 60 * 1000) { tries.set(ip, { n: 1, t: now }); return false; }
  e.n += 1;
  return e.n > 10;
}

router.post('/login', async (req, res) => {
  try {
    if (limited(req.ip)) return res.status(429).json({ message: 'Bahut zyada koshish. 15 minute baad try karo.' });
    const email = String(req.body.email || '').toLowerCase().trim();
    const password = String(req.body.password || '');
    const admin = await Admin.findOne({ email });
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(400).json({ message: 'Email ya password galat hai' });
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/me', protect, (req, res) => {
  res.json({ admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email } });
});

module.exports = router;
