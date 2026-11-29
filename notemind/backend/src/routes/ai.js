const express = require('express');
const { Lecture, Meeting } = require('../models');
const aiService = require('../services/aiService');

const router = express.Router();

router.get('/status', (req, res) => {
  res.json({
    configured: aiService.isConfigured(),
    demoMode: String(process.env.DEMO_MODE || 'true') === 'true',
    model: process.env.LLM_MODEL || 'gpt-4o-mini',
    message: aiService.isConfigured() ? 'AI is configured.' : 'Key not set. The assistant is running in rule-based demo mode.',
  });
});

router.post('/chat', async (req, res, next) => {
  try {
    const { question, lectureId, meetingId, history } = req.body;
    if (!question || !question.trim()) return res.status(400).json({ error: 'question is required' });

    let contextNote = '';
    if (lectureId) {
      const lecture = await Lecture.findById(lectureId).populate('materials');
      if (lecture) {
        contextNote = `Lecture "${lecture.topic}" (${lecture.subject}). Notes summary: ${lecture.notes?.summary || 'n/a'}. ` +
          `Key terms: ${(lecture.notes?.terms || []).map((t) => t.term).join(', ')}. ` +
          `Documents: ${(lecture.materials || []).map((m) => m.extractedText).filter(Boolean).join(' ').slice(0, 1500)}`;
      }
    } else if (meetingId) {
      const meeting = await Meeting.findById(meetingId);
      if (meeting) contextNote = `Meeting "${meeting.title}". Summary: ${meeting.minutes?.summary || 'n/a'}.`;
    }
    const result = await aiService.chat({ question, contextNote, history });
    res.json(result);
  } catch (err) { next(err); }
});

router.get('/questions', (req, res) => {
  res.json({
    suggestions: [
      'Explain the main topic in simple words.',
      'What are the key definitions I should remember?',
      'Break down the most important formula step by step.',
      'Give me an example of this concept.',
      'Summarise this lecture in five bullet points.',
      'Which points are most likely to appear in the exam?',
    ],
  });
});

module.exports = router;
