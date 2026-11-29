const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'were', 'will',
  'have', 'has', 'had', 'not', 'but', 'you', 'your', 'our', 'its', 'it', 'they',
  'their', 'then', 'than', 'into', 'over', 'also', 'such', 'which', 'when', 'what',
  'can', 'may', 'use', 'used', 'using', 'about', 'because', 'there', 'these', 'those',
]);

function splitSentences(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

function keyTerms(text, limit = 8) {
  const counts = new Map();
  const words = String(text || '').match(/[A-Za-z][A-Za-z0-9-]{3,}/g) || [];
  for (const raw of words) {
    const w = raw.trim();
    if (STOPWORDS.has(w.toLowerCase())) continue;
    const weight = /^[A-Z]/.test(w) || /^[A-Z]{2,}$/.test(w) ? 2 : 1;
    counts.set(w, (counts.get(w) || 0) + weight);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term]) => term);
}

function groupBySpeaker(transcript) {
  const faculty = [];
  const others = [];
  for (const seg of transcript || []) {
    const isFaculty = /faculty|teacher|professor|instructor|lecturer/i.test(seg.speaker || '');
    (isFaculty ? faculty : others).push(seg.text || '');
  }
  return { facultyText: faculty.join(' '), otherText: others.join(' ') };
}

function buildNotes({ transcript = [], topic = '', subject = '', materials = [] }) {
  const fullText = transcript.map((s) => s.text || '').join(' ');
  const sentences = splitSentences(fullText);
  const { facultyText } = groupBySpeaker(transcript);

  const defRe = /\b(is defined as|is called|means|refers to|is known as)\b/i;
  const exampleRe = /\b(for example|for instance|e\.g\.|consider|suppose|imagine)\b/i;
  const tipRe = /\b(tip|trick|shortcut|remember|memory|mnemonic|note that)\b/i;
  const examRe = /\b(exam|important|must know|question|likely)\b/i;

  const definitions = [];
  const examples = [];
  const tips = [];
  const examPoints = [];
  const formulas = [];

  for (const s of sentences) {
    if (defRe.test(s) && definitions.length < 8) {
      const [term] = s.split(/\b(is defined as|is called|means|refers to|is known as)\b/i, 1);
      definitions.push({ term: (term || '').trim(), text: s });
    }
    if (exampleRe.test(s) && examples.length < 8) examples.push(s);
    if (tipRe.test(s) && tips.length < 8) tips.push(s);
    if (examRe.test(s) && examPoints.length < 8) examPoints.push(s);
    if (/[=]|\d+\s*[/+\-*^]\s*\d+|formula|equation/i.test(s) && formulas.length < 6) {
      formulas.push({ name: keyTerms(s, 3).join(' ') || 'Formula', formula: s, steps: [] });
    }
  }

  const terms = keyTerms(fullText, 10).map((t) => ({
    term: t,
    meaning: `Key concept mentioned during the lecture on ${topic || subject || 'this topic'}.`,
  }));

  const headings = [];
  if (topic) headings.push(topic);
  if (subject && subject !== topic) headings.push(subject);
  for (const t of keyTerms(fullText, 4)) headings.push(t);

  const facultyExplanations = splitSentences(facultyText).slice(0, 6);

  const documentInsights = [];
  for (const m of materials || []) {
    if (m.extractedText) {
      documentInsights.push(`From "${m.title}": ${splitSentences(m.extractedText).slice(0, 2).join(' ')}`);
    } else if (m.extractionNote) {
      documentInsights.push(`Reference "${m.title}": ${m.extractionNote}`);
    }
  }

  const summarySource = sentences.slice(0, 4).join(' ');
  const summary = summarySource
    ? `This session on ${topic || subject || 'the topic'} covered: ${summarySource}`
    : `No transcript was captured yet for ${topic || subject || 'this session'}.`;

  return {
    headings: [...new Set(headings)].filter(Boolean).slice(0, 8),
    terms,
    definitions,
    formulas,
    examples,
    tips,
    examPoints,
    summary,
    facultyExplanations,
    documentInsights,
    aiAdditions: [],
    generatedBy: 'rules',
  };
}

function buildMinutes({ transcript = [], title = '', participants = [] }) {
  const fullText = transcript.map((s) => `${s.speaker || 'Participant'}: ${s.text || ''}`).join(' ');
  const sentences = splitSentences(fullText);

  const decisionRe = /\b(decided|agreed|approved|we will|final decision|conclusion)\b/i;
  const actionRe = /\b(action item|task|assign|take care|follow up|owner|responsible|deadline|by next|due)\b/i;
  const discussRe = /\b(discuss|raised|point|concern|update|consider|propose)\b/i;

  const decisions = sentences.filter((s) => decisionRe.test(s)).slice(0, 8);
  const discussionPoints = sentences.filter((s) => discussRe.test(s) && !decisionRe.test(s)).slice(0, 10);

  const actionItems = [];
  for (const seg of transcript) {
    if (!actionRe.test(seg.text || '')) continue;
    const ownerMatch = (seg.text || '').match(/\b(?:to|by|with)\s+([A-Z][a-z]+)/);
    const deadlineMatch = (seg.text || '').match(/\b(by|before|due)\s+([A-Za-z0-9 ,/-]{3,30})/i);
    actionItems.push({
      task: seg.text,
      owner: ownerMatch ? ownerMatch[1] : (participants[0] || 'Unassigned'),
      deadline: deadlineMatch ? deadlineMatch[2].trim() : 'Not specified',
    });
    if (actionItems.length >= 8) break;
  }

  const summary = sentences.length
    ? `Meeting "${title}" covered ${sentences.length} discussed points, ${decisions.length} decision(s) and ${actionItems.length} action item(s). ${sentences.slice(0, 2).join(' ')}`
    : `Meeting "${title}" has no captured discussion yet.`;

  return {
    discussionPoints,
    decisions,
    actionItems,
    summary,
    generatedBy: 'rules',
  };
}

function buildMindMap(notes, rootLabel) {
  const root = (rootLabel || 'Notes').replace(/[`"\\]/g, '');
  const lines = ['mindmap', `  root((${root}))`];
  let nodes = 1;

  const push = (section, items) => {
    if (!items || !items.length) return;
    const id = section.replace(/[^A-Za-z0-9]/g, '');
    lines.push(`    ${id}["${section}"]`);
    for (const item of items.slice(0, 6)) {
      const label = String(item).replace(/[`"\\]/g, '').slice(0, 40);
      lines.push(`      ${id} --> ${id}_${nodes}("${label}")`);
      nodes += 1;
    }
  };

  push('Headings', notes.headings);
  push('Key Terms', (notes.terms || []).map((t) => t.term));
  push('Definitions', (notes.definitions || []).map((d) => d.term || d.text));
  push('Formulas', (notes.formulas || []).map((f) => f.name));
  push('Examples', notes.examples);
  push('Exam Points', notes.examPoints);

  return { mermaid: lines.join('\n'), nodeCount: nodes };
}

module.exports = { buildNotes, buildMinutes, buildMindMap, keyTerms, splitSentences };
