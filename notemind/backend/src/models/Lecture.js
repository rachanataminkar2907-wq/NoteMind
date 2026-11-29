const mongoose = require('mongoose');

const segmentSchema = new mongoose.Schema(
  {
    speaker: { type: String, default: 'Faculty' },
    text: { type: String, required: true },
    at: { type: Date, default: Date.now },
    source: { type: String, enum: ['live', 'demo', 'manual'], default: 'manual' },
  },
  { _id: false }
);

const notesSchema = new mongoose.Schema(
  {
    headings: { type: [String], default: [] },
    terms: { type: [{ term: String, meaning: String }], default: [] },
    definitions: { type: [{ term: String, text: String }], default: [] },
    formulas: {
      type: [{ name: String, formula: String, steps: [String] }],
      default: [],
    },
    examples: { type: [String], default: [] },
    tips: { type: [String], default: [] },
    examPoints: { type: [String], default: [] },
    summary: { type: String, default: '' },
    facultyExplanations: { type: [String], default: [] },
    documentInsights: { type: [String], default: [] },
    aiAdditions: { type: [String], default: [] },
    generatedBy: { type: String, default: 'rules' },
  },
  { _id: false }
);

const lectureSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true, trim: true },
    topic: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    speakerMode: {
      type: String,
      enum: ['faculty', 'participant', 'mixed'],
      default: 'faculty',
    },
    targetSpeaker: { type: String, default: 'Faculty' },
    status: { type: String, enum: ['live', 'paused', 'completed'], default: 'live' },
    transcript: { type: [segmentSchema], default: [] },
    notes: { type: notesSchema, default: () => ({}) },
    materials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Material' }],
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lecture', lectureSchema);
