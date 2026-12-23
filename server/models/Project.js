const mongoose = require('mongoose');
module.exports = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, index: true },
  category: { type: String, default: 'Python' }, // Excel, Python, Power BI, Tableau, SQL, ML, Web, Other
  summary: { type: String, default: '' },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  gallery: [String],
  tags: [String],
  metric: { type: String, default: '' },
  metricLabel: { type: String, default: '' },
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  fileUrl: { type: String, default: '' }, // Excel / notebook download
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true }));
