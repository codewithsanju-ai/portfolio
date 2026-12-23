const mongoose = require('mongoose');
module.exports = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
  phone: { type: String, default: '', maxlength: 40 },
  subject: { type: String, default: '', maxlength: 120 },
  message: { type: String, required: true, maxlength: 4000 },
  status: { type: String, enum: ['new', 'replied', 'closed'], default: 'new' },
}, { timestamps: true }));
