const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Cloudinary config: ya to CLOUDINARY_URL (cloudinary://KEY:SECRET@CLOUD) ya teen alag variables
function cloudConfig() {
  let cloud = process.env.CLOUDINARY_CLOUD_NAME;
  let key = process.env.CLOUDINARY_API_KEY;
  let secret = process.env.CLOUDINARY_API_SECRET;
  const url = process.env.CLOUDINARY_URL;
  if ((!cloud || !key || !secret) && url) {
    const m = /^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/.exec(url.trim());
    if (m) { key = m[1]; secret = m[2]; cloud = m[3]; }
  }
  return cloud && key && secret ? { cloud, key, secret } : null;
}

const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];
const uploadsDir = path.join(__dirname, '..', 'uploads');

async function saveToCloudinary(file, cfg) {
  const ext = path.extname(file.originalname).toLowerCase();
  const isImage = IMAGE_EXT.includes(ext);
  // images ka public_id bina extension, baaki files (xlsx, py, pdf...) raw type me extension ke saath
  const publicId = 'portfolio/' + Date.now() + '-' + crypto.randomBytes(4).toString('hex') + (isImage ? '' : ext);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHash('sha1').update(`public_id=${publicId}&timestamp=${timestamp}${cfg.secret}`).digest('hex');

  const form = new FormData();
  form.append('file', new Blob([file.buffer]), file.originalname);
  form.append('api_key', cfg.key);
  form.append('timestamp', String(timestamp));
  form.append('public_id', publicId);
  form.append('signature', signature);

  const resourceType = isImage ? 'image' : 'raw';
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloud}/${resourceType}/upload`, {
    method: 'POST', body: form, signal: AbortSignal.timeout(60000),
  });
  let data = null;
  try { data = await res.json(); } catch { /* not json */ }
  if (!res.ok || !data || !data.secure_url) {
    throw new Error('Cloudinary upload fail: ' + ((data && data.error && data.error.message) || res.status));
  }
  return data.secure_url;
}

function saveToDisk(file) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  const name = Date.now() + '-' + crypto.randomBytes(4).toString('hex') + path.extname(file.originalname).toLowerCase();
  fs.writeFileSync(path.join(uploadsDir, name), file.buffer);
  return '/uploads/' + name;
}

// multer memoryStorage ki file leke final URL deta hai
async function saveUpload(file) {
  const cfg = cloudConfig();
  if (cfg) return { url: await saveToCloudinary(file, cfg), storage: 'cloudinary' };
  return { url: saveToDisk(file), storage: 'local' };
}

module.exports = { saveUpload, cloudConfig };
