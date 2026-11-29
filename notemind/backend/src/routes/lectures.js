const express = require('express');
const { Lecture, Material, MindMap } = require('../models');
const aiService = require('../services/aiService');
const summarizer = require('../services/summarizer');
const { buildNotesPdfStream } = require('../services/pdf');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { q, subject } = req.query;
    const filter = {};
    if (subject) filter.subject = subject;
    if (q) filter.$or = [{ topic: new RegExp(q, 'i') }, { subject: new RegExp(q, 'i') }, { description: new RegExp(q, 'i') }];
    const lectures = await Lecture.find(filter).sort({ updatedAt: -1 }).limit(200);
    res.json(lectures);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { subject, topic, description, speakerMode, targetSpeaker } = req.body;
    if (!subject || !topic) return res.status(400).json({ error: 'subject and topic are required' });
    const lecture = await Lecture.create({ subject, topic, description, speakerMode, targetSpeaker });
    res.status(201).json(lecture);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const lecture = await Lecture.findById(req.params.id).populate('materials');
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    res.json(lecture);
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const { status, speakerMode, targetSpeaker } = req.body;
    const update = {};
    if (status) update.status = status;
    if (speakerMode) update.speakerMode = speakerMode;
    if (targetSpeaker) update.targetSpeaker = targetSpeaker;
    const lecture = await Lecture.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    res.json(lecture);
  } catch (err) { next(err); }
});

router.post('/:id/transcript', async (req, res, next) => {
  try {
    const { speaker, text, source } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const lecture = await Lecture.findByIdAndUpdate(
      req.params.id,
      { $push: { transcript: { speaker: speaker || 'Faculty', text, source: source || 'manual' } } },
      { new: true }
    );
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    res.json(lecture);
  } catch (err) { next(err); }
});

router.delete('/:id/transcript', async (req, res, next) => {
  try {
    const lecture = await Lecture.findByIdAndUpdate(req.params.id, { $set: { transcript: [] } }, { new: true });
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    res.json(lecture);
  } catch (err) { next(err); }
});

router.post('/:id/generate', async (req, res, next) => {
  try {
    const lecture = await Lecture.findById(req.params.id).populate('materials');
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    if (!lecture.transcript.length) return res.status(400).json({ error: 'Add transcript or run the demo before generating notes.' });
    const result = await aiService.generateNotes({
      transcript: lecture.transcript, subject: lecture.subject, topic: lecture.topic, materials: lecture.materials,
    });
    lecture.notes = result.notes;
    lecture.status = 'completed';
    await lecture.save();

    const map = summarizer.buildMindMap(result.notes, lecture.topic);
    await MindMap.findOneAndUpdate(
      { refId: lecture._id },
      { title: lecture.topic, refType: 'lecture', refId: lecture._id, ...map },
      { upsert: true, new: true }
    );
    res.json({ lecture, keyNotSet: result.keyNotSet, generatedBy: result.generatedBy, warning: result.warning });
  } catch (err) { next(err); }
});

router.put('/:id/notes', async (req, res, next) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    lecture.notes = { ...lecture.notes.toObject(), ...req.body };
    await lecture.save();
    res.json(lecture);
  } catch (err) { next(err); }
});

router.post('/:id/materials/:materialId', async (req, res, next) => {
  try {
    const material = await Material.findById(req.params.materialId);
    if (!material) return res.status(404).json({ error: 'Material not found' });
    const lecture = await Lecture.findByIdAndUpdate(req.params.id, { $addToSet: { materials: material._id } }, { new: true }).populate('materials');
    res.json(lecture);
  } catch (err) { next(err); }
});

router.get('/:id/pdf', async (req, res, next) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ error: 'Lecture not found' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="notemind-${lecture._id}.pdf"`);
    buildNotesPdfStream(res, {
      title: `${lecture.subject} — ${lecture.topic}`,
      subtitle: lecture.description,
      notes: lecture.notes ? lecture.notes.toObject() : {},
    });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await Lecture.findByIdAndDelete(req.params.id);
    await MindMap.deleteMany({ refId: req.params.id });
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
