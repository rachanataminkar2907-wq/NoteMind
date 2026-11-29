const mongoose = require('mongoose');

const mindMapSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    refType: { type: String, enum: ['lecture', 'meeting'], default: 'lecture' },
    refId: { type: mongoose.Schema.Types.ObjectId },
    mermaid: { type: String, default: '' },
    nodeCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MindMap', mindMapSchema);
