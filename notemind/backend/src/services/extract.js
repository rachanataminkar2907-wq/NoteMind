const fs = require('fs/promises');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const MAX_BYTES = 15 * 1024 * 1024;

const KIND_MAP = {
  pdf: 'pdf', ppt: 'pptx', pptx: 'pptx', doc: 'docx', docx: 'docx',
  txt: 'txt', md: 'txt', png: 'image', jpg: 'image', jpeg: 'image', webp: 'image', gif: 'image',
};

function detectKind(originalName = '', mimeType = '') {
  const ext = path.extname(originalName).replace('.', '').toLowerCase();
  if (KIND_MAP[ext]) return KIND_MAP[ext];
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType === 'application/pdf') return 'pdf';
  return 'other';
}

function validateUpload(file) {
  if (!file) {
    const err = new Error('No file received.');
    err.status = 400;
    throw err;
  }
  if (file.size > MAX_BYTES) {
    const err = new Error(`File too large. Maximum size is ${MAX_BYTES / 1024 / 1024} MB.`);
    err.status = 413;
    throw err;
  }
  const kind = detectKind(file.originalname, file.mimetype);
  const allowed = ['pdf', 'pptx', 'docx', 'txt', 'image'];
  if (kind === 'other' || !allowed.includes(kind)) {
    const err = new Error('Unsupported file type. Allowed: PDF, PPT/PPTX, DOC/DOCX, TXT, images.');
    err.status = 415;
    throw err;
  }
  return kind;
}

async function extractText(filePath, kind) {
  try {
    if (kind === 'txt') {
      const text = await fs.readFile(filePath, 'utf-8');
      return { text: text.slice(0, 40000), note: '' };
    }
    if (kind === 'pdf') {
      const buffer = await fs.readFile(filePath);
      const data = await pdfParse(buffer);
      return { text: (data.text || '').slice(0, 40000), note: data.text ? '' : 'PDF contained no extractable text (it may be scanned).' };
    }
    if (kind === 'docx') {
      const { value } = await mammoth.extractRawText({ path: filePath });
      return { text: (value || '').slice(0, 40000), note: '' };
    }
    if (kind === 'pptx') {
      return { text: '', note: 'PPTX text extraction is limited in this prototype. The file name and subject are used as context; upload a PDF/TXT export for full document insights.' };
    }
    if (kind === 'image') {
      return { text: '', note: 'Image/handwritten OCR is not enabled in this offline prototype. The file is stored, and a note is added to your study materials.' };
    }
    return { text: '', note: 'Unsupported document. Stored for reference only.' };
  } catch (err) {
    return { text: '', note: `Extraction failed: ${err.message}. The file is stored for reference.` };
  }
}

module.exports = { detectKind, validateUpload, extractText, MAX_BYTES };
