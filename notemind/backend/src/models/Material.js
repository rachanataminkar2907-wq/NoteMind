const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    originalName: { type: String, default: '' },
    mimeType: { type: String, default: '' },
    size: { type: Number, default: 0 },
    kind: {
      type: String,
      enum: ['pdf', 'pptx', 'docx', 'txt', 'image', 'other'],
      default: 'other',
    },
    subject: { type: String, default: '' },
    extractedText: { type: String, default: '' },
    extractionNote: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Material', materialSchema);
