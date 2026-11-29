const summarizer = require('./summarizer');

const LLM_API_URL = process.env.LLM_API_URL || 'https://api.openai.com/v1/chat/completions';
const LLM_MODEL = process.env.LLM_MODEL || 'gpt-4o-mini';

function isConfigured() {
  return Boolean(process.env.LLM_API_KEY);
}

function keyNotSetError(feature) {
  const err = new Error(
    `AI key not set. The "${feature}" feature is showing rule-based demo output. ` +
      'Set LLM_API_KEY in your .env to enable live AI generation.'
  );
  err.code = 'KEY_NOT_SET';
  err.status = 200;
  return err;
}

async function callLLM(systemPrompt, userPrompt) {
  if (!isConfigured()) throw keyNotSetError('AI generation');
  const res = await fetch(LLM_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model: LLM_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.3,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`LLM request failed (${res.status}): ${body.slice(0, 200)}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function generateNotes({ transcript, subject, topic, materials }) {
  const context = {
    transcript: transcript.map((s) => ({ speaker: s.speaker, text: s.text })),
    subject,
    topic,
    documents: (materials || []).map((m) => m.extractedText).filter(Boolean),
  };
  if (!isConfigured()) {
    const notes = summarizer.buildNotes({ transcript, subject, topic, materials });
    return { notes, generatedBy: 'rules', keyNotSet: true };
  }
  try {
    const text = await callLLM(
      'You are a study-notes assistant. Return STRICT JSON with keys: headings (string[]), terms ({term,meaning}[]), definitions ({term,text}[]), formulas ({name,formula,steps[]}[]), examples (string[]), tips (string[]), examPoints (string[]), summary (string), facultyExplanations (string[]), documentInsights (string[]), aiAdditions (string[]). Preserve technical terms exactly. Never invent verified lecture content; put uncertain extras in aiAdditions.',
      JSON.stringify(context).slice(0, 12000)
    );
    const notes = JSON.parse(text.replace(/```json|```/g, '').trim());
    return { notes, generatedBy: 'llm', keyNotSet: false };
  } catch (err) {
    const notes = summarizer.buildNotes({ transcript, subject, topic, materials });
    return { notes, generatedBy: 'rules-fallback', keyNotSet: false, warning: err.message };
  }
}

async function generateMinutes({ transcript, title, participants }) {
  if (!isConfigured()) {
    return {
      minutes: summarizer.buildMinutes({ transcript, title, participants }),
      generatedBy: 'rules',
      keyNotSet: true,
    };
  }
  try {
    const text = await callLLM(
      'You are a meeting-minutes assistant. Return STRICT JSON with keys: discussionPoints (string[]), decisions (string[]), actionItems ({task,owner,deadline}[]), summary (string).',
      JSON.stringify({ title, participants, transcript }).slice(0, 12000)
    );
    return { minutes: JSON.parse(text.replace(/```json|```/g, '').trim()), generatedBy: 'llm', keyNotSet: false };
  } catch (err) {
    return {
      minutes: summarizer.buildMinutes({ transcript, title, participants }),
      generatedBy: 'rules-fallback',
      keyNotSet: false,
      warning: err.message,
    };
  }
}

async function chat({ question, contextNote, history = [] }) {
  if (!isConfigured()) {
    const err = keyNotSetError('AI Assistant');
    const fallback =
      `Demo answer (AI key not set): Based on the current session about "${contextNote || 'your notes'}", ` +
      `here is a rule-based response to "${question}". Configure LLM_API_KEY for a full AI answer.`;
    return { answer: fallback, generatedBy: 'rules', keyNotSet: true, notice: err.message };
  }
  try {
    const messages = [
      { role: 'system', content: `You are the NoteMind learning assistant. Use this session context when relevant:\n${contextNote || 'No notes available yet.'}` },
      ...history.slice(-8),
      { role: 'user', content: question },
    ];
    const res = await fetch(LLM_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.LLM_API_KEY}` },
      body: JSON.stringify({ model: LLM_MODEL, messages, temperature: 0.4 }),
    });
    if (!res.ok) throw new Error(`LLM error ${res.status}`);
    const data = await res.json();
    return { answer: data.choices?.[0]?.message?.content || '', generatedBy: 'llm', keyNotSet: false };
  } catch (err) {
    return {
      answer: `The AI service is unavailable right now (${err.message}). Please try again or check your API settings.`,
      generatedBy: 'none',
      keyNotSet: false,
    };
  }
}

module.exports = { isConfigured, generateNotes, generateMinutes, chat, callLLM };
