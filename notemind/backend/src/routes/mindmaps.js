const express = require('express');
const { MindMap, Lecture, Meeting } = require('../models');
const summarizer = require('../services/summarizer');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const maps = await MindMap.find().sort({ updatedAt: -1 }).limit(200);
    res.json(maps);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const map = await MindMap.findById(req.params.id);
    if (!map) return res.status(404).json({ error: 'Mind map not found' });
    res.json(map);
  } catch (err) { next(err); }
});

router.post('/build/:refType/:refId', async (req, res, next) => {
  try {
    const { refType, refId } = req.params;
    const doc = refType === 'meeting' ? await Meeting.findById(refId) : await Lecture.findById(refId);
    if (!doc) return res.status(404).json({ error: 'Source not found' });
    const notes = refType === 'meeting'
      ? { headings: [doc.title], examples: (doc.minutes?.discussionPoints) || [], examPoints: (doc.minutes?.actionItems || []).map((a) => a.task), terms: [], definitions: [], formulas: [] }
      : doc.notes || {};
    const map = summarizer.buildMindMap(notes, refType === 'meeting' ? doc.title : doc.topic);
    const saved = await MindMap.findOneAndUpdate(
      { refId: doc._id },
      { title: refType === 'meeting' ? doc.title : doc.topic, refType, refId: doc._id, ...map },
      { upsert: true, new: true }
    );
    res.json(saved);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try { await MindMap.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (err) { next(err); }
});

module.exports = router;
