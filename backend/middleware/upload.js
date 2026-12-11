const multer = require('multer');
const path = require('path');
const fs = require('fs');

const defaultDir = process.env.VERCEL
  ? '/tmp/uploads'
  : path.join(__dirname, '..', 'uploads');
const uploadDir = path.resolve(process.env.UPLOAD_DIR || defaultDir);

if (!process.env.VERCEL && !fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = { upload, uploadDir };
