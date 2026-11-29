const express = require('express');
const { Lecture, Meeting, Material, MindMap } = require('../models');
const demoData = require('../services/demoData');
const summarizer = require('../services/summarizer');

const router = express.Router();

router.get('/status', (req, res) => {
  res.json({
    demoMode: String(process.env.DEMO_MODE || 'true') === 'true',
    notice: 'Demo mode uses scripted sample transcripts, clearly labelled as simulated. It is not real microphone transcription.',
  });
});

router.post('/lecture', async (req, res, next) => {
  try {
    const { topic = 'Machine Learning Basics', subject = 'Computer Science' } = req.body;
    const script = demoData.getLectureScript(topic);
    const transcript = script.map((s) => ({ ...s, source: 'demo' }));
    const notes = summarizer.buildNotes({ transcript, subject, topic, materials: [] });
    const map = summarizer.buildMindMap(notes, topic);
    const lecture = await Lecture.create({ subject, topic, description: 'Sample lecture generated in demo mode.', transcript, notes, status: 'completed', isDemo: true });
    await MindMap.create({ title: topic, refType: 'lecture', refId: lecture._id, ...map });
    res.status(201).json(lecture);
  } catch (err) { next(err); }
});

router.post('/meeting', async (req, res, next) => {
  try {
    const { title = 'Product Launch Sync' } = req.body;
    const script = demoData.getMeetingScript();
    const transcript = script.map((s) => ({ ...s, source: 'demo' }));
    const participants = [...new Set(script.map((s) => s.speaker))];
    const minutes = summarizer.buildMinutes({ transcript, title, participants });
    const meeting = await Meeting.create({ title, participants, transcript, minutes, status: 'completed', isDemo: true });
    const map = summarizer.buildMindMap({ headings: [title, ...minutes.decisions.slice(0, 4)], terms: [], definitions: [], formulas: [], examples: minutes.discussionPoints, examPoints: minutes.actionItems.map((a) => a.task) }, title);
    await MindMap.create({ title, refType: 'meeting', refId: meeting._id, ...map });
    res.status(201).json(meeting);
  } catch (err) { next(err); }
});

router.post('/seed', async (req, res, next) => {
  try {
    const existing = await Material.countDocuments();
    if (existing > 0) return res.json({ seeded: false, message: 'Materials already exist.' });
    const created = await Material.insertMany(demoData.SAMPLE_MATERIALS);
    res.status(201).json({ seeded: true, materials: created });
  } catch (err) { next(err); }
});

module.exports = router;
