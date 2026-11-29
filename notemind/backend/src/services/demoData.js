const LECTURE_SCRIPTS = {
  default: [
    { speaker: 'Faculty', text: 'Today we will study machine learning, starting with supervised learning.' },
    { speaker: 'Faculty', text: 'Supervised learning is defined as learning a mapping from inputs to outputs using labeled examples.' },
    { speaker: 'Faculty', text: 'Remember this tip: labels are the answers, features are the inputs.' },
    { speaker: 'Faculty', text: 'For example, predicting house prices from size and location is a regression task.' },
    { speaker: 'Faculty', text: 'Accuracy is a formula, accuracy equals correct predictions divided by total predictions.' },
    { speaker: 'Faculty', text: 'Important exam point: know the difference between classification and regression.' },
    { speaker: 'Student', text: 'Sir, can you repeat the difference between precision and recall?' },
    { speaker: 'Faculty', text: 'Precision means how many selected items are relevant, recall means how many relevant items are selected.' },
    { speaker: 'Faculty', text: 'A shortcut to remember: precision cares about false positives, recall cares about false negatives.' },
    { speaker: 'Faculty', text: 'Let us summarise: we covered supervised learning, regression, classification, and evaluation metrics.' },
  ],
  physics: [
    { speaker: 'Faculty', text: 'Today we cover Newton second law of motion.' },
    { speaker: 'Faculty', text: 'Force is defined as mass times acceleration, F equals m a.' },
    { speaker: 'Faculty', text: 'For example, pushing a shopping trolley shows this relationship.' },
    { speaker: 'Faculty', text: 'A memory tip: force is how strongly you push, mass resists change.' },
    { speaker: 'Faculty', text: 'Important exam point: units of force are newtons.' },
  ],
};

const MEETING_SCRIPT = [
  { speaker: 'Priya', text: 'We should discuss the launch date for the new dashboard.' },
  { speaker: 'Arun', text: 'The design is ready, but the backend API needs two more days.' },
  { speaker: 'Priya', text: 'We decided to move the launch to Friday.' },
  { speaker: 'Arun', text: 'Action item: I will finish the API by Thursday.' },
  { speaker: 'Meera', text: 'I will prepare the marketing email, deadline is next Wednesday.' },
  { speaker: 'Priya', text: 'We agreed to run a small beta with five users first.' },
  { speaker: 'Arun', text: 'I will share the beta feedback report by Monday.' },
  { speaker: 'Meera', text: 'Let us also consider a fallback plan if the beta fails.' },
];

const SAMPLE_MATERIALS = [
  {
    title: 'Machine Learning — Lecture Handout (PDF sample)',
    kind: 'txt',
    subject: 'Machine Learning',
    extractedText:
      'Supervised learning uses labeled data. Common algorithms include linear regression and decision trees. Evaluation metrics are accuracy, precision, recall and F1 score.',
  },
  {
    title: 'Newton Laws — Slides (PPTX sample)',
    kind: 'pptx',
    subject: 'Physics',
    extractionNote: 'PPTX text extraction is limited in this prototype. Upload a PDF/TXT export for full insights.',
  },
];

function getLectureScript(topic = '') {
  const key = String(topic).toLowerCase();
  if (key.includes('physic') || key.includes('motion') || key.includes('newton')) return LECTURE_SCRIPTS.physics;
  return LECTURE_SCRIPTS.default;
}

function getMeetingScript() {
  return MEETING_SCRIPT;
}

module.exports = { getLectureScript, getMeetingScript, SAMPLE_MATERIALS };
