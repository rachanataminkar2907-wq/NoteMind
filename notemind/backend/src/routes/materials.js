const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { Material } = require('../models');
const { validateUpload, extractText } = require('../services/extract');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const upload = multer({ dest: uploadDir, limits: { fileSize: 15 * 1024 * 1024 } });

router.get('/', async (req, res, next) => {
  try {
    const materials = await Material.find().sort({ createdAt: -1 }).limit(200);
    res.json(materials);
  } catch (err) { next(err); }
});

router.post('/', (req, res, next) => {
  upload.single('file')(req, res, async (multerErr) => {
    if (multerErr) {
      const status = multerErr.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      return res.status(status).json({ error: multerErr.code === 'LIMIT_FILE_SIZE' ? 'File too large (max 15 MB).' : multerErr.message });
    }
    try {
      const kind = validateUpload(req.file);
      const { text, note } = await extractText(req.file.path, kind);
      const material = await Material.create({
        title: req.body.title || req.file.originalname,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        kind,
        subject: req.body.subject || '',
        extractedText: text,
        extractionNote: note,
      });
      res.status(201).json(material);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  });
});

router.get('/:id', async (req, res, next) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) return res.status(404).json({ error: 'Material not found' });
    res.json(material);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try { await Material.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (err) { next(err); }
});

module.exports = router;
