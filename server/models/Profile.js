const mongoose = require('mongoose');
const s = { type: String, default: '' };
module.exports = mongoose.model('Profile', new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  name: s, role: s, typed: [String], headline: s, subHeadline: s, about: s,
  photo: s, resume: s, availability: { type: String, default: 'Open to collaboration' },
  email: s, phone: s, whatsapp: s, location: s, education: s,
  githubUsername: s, github: s, linkedin: s, instagram: s,
  stats: [{ label: String, value: Number, suffix: String }],
  skills: [{ name: String, level: Number, group: String }],
  timeline: [{ tag: String, title: String, text: String }],
}, { timestamps: true }));
