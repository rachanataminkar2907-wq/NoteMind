const { Lecture, Meeting } = require('../models');
const demoData = require('../services/demoData');

function persistSegment(sessionType, sessionId, segment) {
  const Model = sessionType === 'meeting' ? Meeting : Lecture;
  if (!sessionId) return Promise.resolve();
  return Model.findByIdAndUpdate(
    sessionId,
    { $push: { transcript: { ...segment, at: new Date() } } },
    { new: true }
  ).catch((err) => console.warn('[socket] persist failed:', err.message));
}

module.exports = function attachLiveSocket(io) {
  io.on('connection', (socket) => {
    let timer = null;
    let script = [];
    let index = 0;
    let session = {};

    const emitSegment = (segment) => {
      const payload = { ...segment, at: new Date().toISOString() };
      socket.emit('live:segment', payload);
      persistSegment(session.sessionType, session.sessionId, payload);
    };

    const stopTimer = () => { if (timer) clearInterval(timer); timer = null; };

    const tick = () => {
      if (index >= script.length) {
        stopTimer();
        socket.emit('live:demo-ended', { sessionId: session.sessionId });
        return;
      }
      const base = script[index];
      index += 1;
      const speaker = session.targetSpeaker || base.speaker;
      emitSegment({ ...base, speaker, source: 'demo' });
      socket.emit('live:progress', { index, total: script.length });
    };

    socket.on('live:start', (payload = {}) => {
      session = {
        sessionType: payload.sessionType === 'meeting' ? 'meeting' : 'lecture',
        sessionId: payload.sessionId,
        targetSpeaker: payload.targetSpeaker,
        topic: payload.topic,
        mode: payload.mode || 'demo',
      };
      script = session.sessionType === 'meeting'
        ? demoData.getMeetingScript()
        : demoData.getLectureScript(session.topic);
      index = 0;
      stopTimer();
      socket.emit('live:started', { mode: session.mode, total: script.length });
      timer = setInterval(tick, payload.interval || 2200);
      tick();
    });

    socket.on('live:pause', () => { stopTimer(); socket.emit('live:paused', { index }); });

    socket.on('live:resume', ({ interval } = {}) => {
      if (timer) return;
      timer = setInterval(tick, interval || 2200);
      socket.emit('live:resumed', { index });
    });

    socket.on('live:stop', () => { stopTimer(); socket.emit('live:stopped', { index, total: script.length }); });

    socket.on('live:segment', (segment = {}) => {
      if (!segment.text) return;
      emitSegment({ speaker: segment.speaker || session.targetSpeaker || 'Speaker', text: segment.text, source: 'live' });
    });

    socket.on('disconnect', stopTimer);
  });
};
