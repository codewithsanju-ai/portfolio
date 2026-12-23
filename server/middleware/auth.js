const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// 401 sirf tab jab token galat/expire ho. Baaki errors par 500, taaki reload par logout na ho.
exports.protect = async (req, res, next) => {
  try {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Login zaroori hai' });
    const data = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(data.id).select('-password');
    if (!admin) return res.status(401).json({ message: 'Admin nahi mila' });
    req.admin = admin;
    next();
  } catch (err) {
    if (['JsonWebTokenError', 'TokenExpiredError', 'NotBeforeError'].includes(err.name)) {
      return res.status(401).json({ message: 'Session expire ho gaya, dobara login karo' });
    }
    res.status(500).json({ message: 'Server error: ' + err.message });
  }
};
