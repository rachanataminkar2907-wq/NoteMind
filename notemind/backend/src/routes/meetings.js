const express = require('express');
const { Meeting, MindMap } = require('../models');
const aiService = require('../services/aiService');
const summarizer = require('../services/summarizer');
const { buildMinutesPdfStream } = require('../services/pdf');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { q } = req.query;
    const filter = q ? { $or: [{ title: new RegExp(q, 'i') }, { participants: new RegExp(q, 'i') }] } : {};
    const meetings = await Meeting.find(filter).sort({ updatedAt: -1 }).limit(200);
    res.json(meetings);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, participants, speakerMode, targetSpeaker } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const list = Array.isArray(participants) ? participants : String(participants || '').split(',').map((p) => p.trim()).filter(Boolean);
    const meeting = await Meeting.create({ title, participants: list, speakerMode, targetSpeaker });
    res.status(201).json(meeting);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    res.json(meeting);
  } catch (err) { next(err); }
});

router.post('/:id/transcript', async (req, res, next) => {
  try {
    const { speaker, text, source } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const meeting = await Meeting.findByIdAndUpdate(
      req.params.id,
      { $push: { transcript: { speaker: speaker || 'Participant', text, source: source || 'manual' } } },
      { new: true }
    );
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    res.json(meeting);
  } catch (err) { next(err); }
});

router.post('/:id/generate', async (req, res, next) => {
  try {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    if (!meeting.transcript.length) return res.status(400).json({ error: 'No transcript captured yet.' });
    const result = await aiService.generateMinutes({ transcript: meeting.transcript, title: meeting.title, participants: meeting.participants });
    meeting.minutes = result.minutes;
    meeting.status = 'completed';
    await meeting.save();

    const map = summarizer.buildMindMap(
      { headings: [meeting.title, ...result.minutes.decisions.slice(0, 4)], terms: [], definitions: [], formulas: [], examples: result.minutes.discussionPoints, examPoints: result.minutes.actionItems.map((a) => a.task) },
      meeting.title
    );
    await MindMap.findOneAndUpdate(
      { refId: meeting._id },
      { title: meeting.title, refType: 'meeting', refId: meeting._id, ...map },
      { upsert: true, new: true }
    );
    res.json({ meeting, keyNotSet: result.keyNotSet, generatedBy: result.generatedBy, warning: result.warning });
  } catch (err) { next(err); }
});

router.put('/:id/minutes', async (req, res, next) => {
  try {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    meeting.minutes = { ...meeting.minutes.toObject(), ...req.body };
    await meeting.save();
    res.json(meeting);
  } catch (err) { next(err); }
});

router.get('/:id/pdf', async (req, res, next) => {
  try {
    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) return res.status(404).json({ error: 'Meeting not found' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="notemind-meeting-${meeting._id}.pdf"`);
    buildMinutesPdfStream(res, {
      title: meeting.title,
      participants: meeting.participants,
      minutes: meeting.minutes ? meeting.minutes.toObject() : {},
      transcript: meeting.transcript,
    });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await Meeting.findByIdAndDelete(req.params.id);
    await MindMap.deleteMany({ refId: req.params.id });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
