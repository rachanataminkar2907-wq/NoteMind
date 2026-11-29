const mongoose = require('mongoose');

const segmentSchema = new mongoose.Schema(
  {
    speaker: { type: String, default: 'Participant' },
    text: { type: String, required: true },
    at: { type: Date, default: Date.now },
    source: { type: String, enum: ['live', 'demo', 'manual'], default: 'manual' },
  },
  { _id: false }
);

const minutesSchema = new mongoose.Schema(
  {
    discussionPoints: { type: [String], default: [] },
    decisions: { type: [String], default: [] },
    actionItems: {
      type: [{ task: String, owner: String, deadline: String }],
      default: [],
    },
    summary: { type: String, default: '' },
    generatedBy: { type: String, default: 'rules' },
  },
  { _id: false }
);

const meetingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    participants: { type: [String], default: [] },
    speakerMode: {
      type: String,
      enum: ['faculty', 'participant', 'mixed'],
      default: 'mixed',
    },
    targetSpeaker: { type: String, default: 'Participant' },
    status: { type: String, enum: ['live', 'paused', 'completed'], default: 'live' },
    transcript: { type: [segmentSchema], default: [] },
    minutes: { type: minutesSchema, default: () => ({}) },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Meeting', meetingSchema);
