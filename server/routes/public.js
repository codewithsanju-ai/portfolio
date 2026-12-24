const router = require('express').Router();
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Message = require('../models/Message');

router.get('/profile', async (req, res) => {
  try {
    const p = await Profile.findOne({ key: 'main' }).lean();
    res.json(p || {});
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/projects', async (req, res) => {
  try {
    const q = { published: true };
    if (req.query.category && req.query.category !== 'All') q.category = String(req.query.category);
    const items = await Project.find(q).sort({ featured: -1, order: 1, createdAt: -1 }).lean();
    res.json(items);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/projects/:slug', async (req, res) => {
  try {
    const p = await Project.findOne({ slug: req.params.slug, published: true }).lean();
    if (!p) return res.status(404).json({ message: 'Project not found' });
    const related = await Project.find({ published: true, _id: { $ne: p._id }, category: p.category }).limit(3).lean();
    res.json({ ...p, related });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

const sent = new Map(); // ip -> [timestamps]
router.post('/messages', async (req, res) => {
  try {
    const now = Date.now();
    const list = (sent.get(req.ip) || []).filter((t) => now - t < 10 * 60 * 1000);
    if (list.length >= 5) return res.status(429).json({ message: 'Too many messages. Please try again in a few minutes.' });
    const { name, email, phone, subject, message, website } = req.body || {};
    if (website) return res.json({ ok: true }); // honeypot field: only bots fill it
    if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) return res.status(400).json({ message: 'Please enter a valid email' });
    await Message.create({
      name: String(name).slice(0, 120), email: String(email).slice(0, 200),
      phone: String(phone || '').slice(0, 40), subject: String(subject || '').slice(0, 120), message: String(message).slice(0, 4000),
    });
    list.push(now); sent.set(req.ip, list);
    res.status(201).json({ ok: true });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;