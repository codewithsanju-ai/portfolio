const router = require('express').Router();
const path = require('path');
const multer = require('multer');
const { protect } = require('../middleware/auth');
const { saveUpload } = require('../utils/storage');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Message = require('../models/Message');

router.use(protect);

// ---------- Upload (images + excel/python files) ----------
const ALLOWED = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.xlsx', '.xlsm', '.xls', '.csv', '.pdf', '.py', '.ipynb', '.zip', '.pbix', '.twbx'];
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED.includes(ext)) return cb(new Error('Ye file type allowed nahi hai: ' + ext));
    cb(null, true);
  },
});
router.post('/upload', (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ message: err.message });
    if (!req.file) return res.status(400).json({ message: 'File nahi mili' });
    try {
      const r = await saveUpload(req.file);
      res.json({ url: r.url, name: req.file.originalname, storage: r.storage });
    } catch (e) { res.status(502).json({ message: e.message }); }
  });
});

// ---------- Profile ----------
const PROFILE_FIELDS = ['name', 'role', 'typed', 'headline', 'subHeadline', 'about', 'photo', 'resume', 'availability', 'email', 'phone', 'whatsapp',
  'location', 'education', 'githubUsername', 'github', 'linkedin', 'instagram', 'stats', 'skills', 'timeline'];
router.get('/profile', async (req, res) => {
  try { res.json((await Profile.findOne({ key: 'main' }).lean()) || {}); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
router.put('/profile', async (req, res) => {
  try {
    const data = {};
    PROFILE_FIELDS.forEach((f) => { if (req.body[f] !== undefined) data[f] = req.body[f]; });
    const p = await Profile.findOneAndUpdate({ key: 'main' }, { $set: data }, { new: true, upsert: true, setDefaultsOnInsert: true });
    res.json(p);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// ---------- Projects ----------
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';
async function uniqueSlug(title, ignoreId) {
  const base = slugify(title);
  let slug = base, n = 1;
  while (await Project.exists({ slug, ...(ignoreId ? { _id: { $ne: ignoreId } } : {}) })) slug = `${base}-${++n}`;
  return slug;
}
const PROJECT_FIELDS = ['title', 'category', 'summary', 'description', 'image', 'gallery', 'tags', 'metric', 'metricLabel', 'githubUrl', 'liveUrl', 'fileUrl', 'featured', 'published', 'order'];
const pick = (body) => { const d = {}; PROJECT_FIELDS.forEach((f) => { if (body[f] !== undefined) d[f] = body[f]; }); return d; };

router.get('/projects', async (req, res) => {
  try { res.json(await Project.find().sort({ featured: -1, order: 1, createdAt: -1 }).lean()); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
router.post('/projects', async (req, res) => {
  try {
    const d = pick(req.body);
    if (!d.title) return res.status(400).json({ message: 'Title zaroori hai' });
    d.slug = await uniqueSlug(d.title);
    res.status(201).json(await Project.create(d));
  } catch (err) { res.status(400).json({ message: err.message }); }
});
router.put('/projects/:id', async (req, res) => {
  try {
    const d = pick(req.body);
    const cur = await Project.findById(req.params.id);
    if (!cur) return res.status(404).json({ message: 'Project nahi mila' });
    if (d.title && d.title !== cur.title) d.slug = await uniqueSlug(d.title, cur._id);
    res.json(await Project.findByIdAndUpdate(req.params.id, { $set: d }, { new: true }));
  } catch (err) { res.status(400).json({ message: err.message }); }
});
router.delete('/projects/:id', async (req, res) => {
  try { await Project.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

// ---------- Messages ----------
router.get('/messages', async (req, res) => {
  try { res.json(await Message.find().sort({ createdAt: -1 }).lean()); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
router.patch('/messages/:id', async (req, res) => {
  try {
    const status = req.body.status;
    if (!['new', 'replied', 'closed'].includes(status)) return res.status(400).json({ message: 'Status galat hai' });
    res.json(await Message.findByIdAndUpdate(req.params.id, { status }, { new: true }));
  } catch (err) { res.status(500).json({ message: err.message }); }
});
router.delete('/messages/:id', async (req, res) => {
  try { await Message.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

// ---------- Dashboard ----------
router.get('/stats', async (req, res) => {
  try {
    const [projects, messages] = await Promise.all([Project.find().lean(), Message.find().sort({ createdAt: -1 }).lean()]);
    const byCategory = {};
    projects.forEach((p) => { byCategory[p.category] = (byCategory[p.category] || 0) + 1; });
    res.json({
      projects: projects.length,
      published: projects.filter((p) => p.published).length,
      featured: projects.filter((p) => p.featured).length,
      messages: messages.length,
      newMessages: messages.filter((m) => m.status === 'new').length,
      byCategory: Object.entries(byCategory).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value),
      recent: messages.slice(0, 5),
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
