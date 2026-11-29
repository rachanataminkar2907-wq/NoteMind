"""English learning content for NoteMind."""

LANG_CODE = "en"

VOCABULARY = [
    {"level": "A1", "topic": "Greetings", "term": "hello", "reading": "/h\u0259\u02c8lo\u028a/", "meaning": "a greeting used when meeting someone", "example": "Hello, I am Anna. — Hello, I am Anna."},
    {"level": "A1", "topic": "Numbers", "term": "three", "reading": "/\u03b8ri\u02d0/", "meaning": "the number 3", "example": "I have three cats. — I have three cats."},
    {"level": "A1", "topic": "Family", "term": "brother", "reading": "/\u02c8br\u028c\u00f0\u0259r/", "meaning": "a boy or man who has the same parents as you", "example": "This is my brother. — This is my brother."},
    {"level": "A2", "topic": "Food", "term": "delicious", "reading": "/d\u026a\u02c8l\u026a\u0283\u0259s/", "meaning": "tasting very good", "example": "This soup is delicious. — This soup is delicious."},
    {"level": "A2", "topic": "Directions", "term": "opposite", "reading": "/\u02c8\u0252p\u0259z\u026at/", "meaning": "facing or across from something", "example": "The bank is opposite the park. — The bank is opposite the park."},
    {"level": "A2", "topic": "Travel", "term": "luggage", "reading": "/\u02c8l\u028c\u0261\u026ad\u0292/", "meaning": "the bags you take when you travel", "example": "Where can I leave my luggage? — Where can I leave my luggage?"},
    {"level": "B1", "topic": "Work", "term": "colleague", "reading": "/\u02c8k\u0252li\u02d0\u0261/", "meaning": "a person you work with", "example": "My colleague helped me finish the report. — My colleague helped me finish the report."},
    {"level": "B1", "topic": "Feelings", "term": "anxious", "reading": "/\u02c8\u00e6\u014bk\u0283\u0259s/", "meaning": "feeling worried or nervous", "example": "I felt anxious before the exam. — I felt anxious before the exam."},
    {"level": "B2", "topic": "Society", "term": "sustainable", "reading": "/s\u0259\u02c8ste\u026an\u0259bl/", "meaning": "able to continue without harming the environment", "example": "We need more sustainable energy sources. — We need more sustainable energy sources."},
    {"level": "B2", "topic": "Opinions", "term": "nevertheless", "reading": "/\u02ccnev\u0259r\u00f0\u0259\u02c8les/", "meaning": "in spite of that; however", "example": "It was hard; nevertheless, we succeeded. — It was hard; nevertheless, we succeeded."},
    {"level": "C1", "topic": "Abstract", "term": "inevitable", "reading": "/\u026an\u02c8ev\u026at\u0259bl/", "meaning": "certain to happen and impossible to avoid", "example": "Change is inevitable in any organisation. — Change is inevitable in any organisation."},
    {"level": "C1", "topic": "Nuance", "term": "ambiguous", "reading": "/\u00e6m\u02c8b\u026a\u0261ju\u0259s/", "meaning": "having more than one possible meaning; unclear", "example": "His reply was deliberately ambiguous. — His reply was deliberately ambiguous."},
    {"level": "C2", "topic": "Culture", "term": "juxtapose", "reading": "/\u02ccd\u0292\u028ckst\u0259\u02c8po\u028az/", "meaning": "to place two things together to show contrast", "example": "The film juxtaposes wealth and poverty. — The film juxtaposes wealth and poverty."},
    {"level": "C2", "topic": "Nuance", "term": "ubiquitous", "reading": "/ju\u02d0\u02c8b\u026akw\u026at\u0259s/", "meaning": "present everywhere at the same time", "example": "Smartphones are now ubiquitous. — Smartphones are now ubiquitous."},
]

GRAMMAR = [
    {"level": "A1", "topic": "Plurals", "prompt": "I have two __ .", "options": ["book", "books", "bookes", "book's"], "answer": 1, "explanation": "Regular nouns form the plural by adding -s, so 'two books' is correct."},
    {"level": "A1", "topic": "Articles", "prompt": "She is __ teacher.", "options": ["a", "an", "the", "no article"], "answer": 0, "explanation": "Use 'a' before a word that starts with a consonant sound, as in 'a teacher'."},
    {"level": "A2", "topic": "Past simple", "prompt": "Yesterday we __ to the beach.", "options": ["go", "went", "gone", "going"], "answer": 1, "explanation": "The past simple form of 'go' is 'went'."},
    {"level": "A2", "topic": "Comparatives", "prompt": "This box is __ than that one.", "options": ["heavy", "heavier", "heaviest", "more heavy"], "answer": 1, "explanation": "Short adjectives form the comparative with -er, so we say 'heavier than'."},
    {"level": "B1", "topic": "Present perfect", "prompt": "I __ never been to Japan.", "options": ["have", "has", "am", "did"], "answer": 0, "explanation": "Present perfect uses have/has plus a past participle: 'I have never been'."},
    {"level": "B1", "topic": "Conditionals", "prompt": "If it __ tomorrow, we will stay home.", "options": ["rain", "rains", "rained", "will rain"], "answer": 1, "explanation": "In the first conditional, the if-clause uses the present simple: 'if it rains'."},
    {"level": "B2", "topic": "Passive voice", "prompt": "The bridge __ built in 1990.", "options": ["is", "was", "has", "were"], "answer": 1, "explanation": "A past passive is formed with was/were plus a past participle: 'was built'."},
    {"level": "C1", "topic": "Inversion", "prompt": "Rarely __ such a beautiful sunset.", "options": ["I have seen", "have I seen", "I saw", "did I saw"], "answer": 1, "explanation": "After a negative adverbial like 'rarely', invert the subject and auxiliary: 'have I seen'."},
    {"level": "C2", "topic": "Subjunctive", "prompt": "The committee recommended that he __ present.", "options": ["is", "be", "was", "were being"], "answer": 1, "explanation": "The mandative subjunctive uses the base form 'be' after verbs like 'recommended that'."},
]

SHADOWING = [
    {"level": "A1", "topic": "Self introduction", "text": "Hello, my name is Sam. Nice to meet you.", "translation": "Hello, my name is Sam. Nice to meet you.", "tip": "Stress the first syllable of 'nice' and keep a friendly rising tone."},
    {"level": "A1", "topic": "Greetings", "text": "Good morning! How are you today?", "translation": "Good morning! How are you today?", "tip": "Let your intonation rise at the end to signal a question."},
    {"level": "A2", "topic": "Shopping", "text": "Excuse me, how much does this cost?", "translation": "Excuse me, how much does this cost?", "tip": "Link 'does this' smoothly so it sounds like 'duz-this'."},
    {"level": "B1", "topic": "Directions", "text": "Could you tell me the way to the train station?", "translation": "Could you tell me the way to the train station?", "tip": "Keep a polite, gentle falling tone on the final word 'station'."},
    {"level": "B2", "topic": "Work", "text": "I'd like to schedule a meeting for next week.", "translation": "I'd like to schedule a meeting for next week.", "tip": "Contract 'I would' to 'I'd' so the sentence flows naturally."},
    {"level": "C1", "topic": "Opinions", "text": "From my perspective, the proposal needs further discussion.", "translation": "From my perspective, the proposal needs further discussion.", "tip": "Pause briefly after 'perspective' to signal a change of thought."},
    {"level": "C2", "topic": "Culture", "text": "Language shapes the way we perceive reality.", "translation": "Language shapes the way we perceive reality.", "tip": "Stress 'shapes' and 'perceive' to bring out the key ideas."},
]

LISTENING = [
    {"level": "A1", "topic": "At the station", "script": "The next train to London leaves at nine fifteen.", "translation": "The next train to London leaves at nine fifteen.", "question": "What time does the train leave?", "options": ["9:15", "9:50", "8:15", "9:05"], "answer": 0},
    {"level": "A1", "topic": "Food", "script": "For breakfast I usually have coffee and toast.", "translation": "For breakfast I usually have coffee and toast.", "question": "What does the speaker have for breakfast?", "options": ["Coffee and toast", "Tea and eggs", "Juice and bread", "Milk and cereal"], "answer": 0},
    {"level": "A2", "topic": "Shopping", "script": "This jacket is on sale for forty dollars.", "translation": "This jacket is on sale for forty dollars.", "question": "How much is the jacket?", "options": ["$14", "$40", "$44", "$4"], "answer": 1},
    {"level": "B1", "topic": "Travel", "script": "If the weather is good, we'll visit the castle tomorrow.", "translation": "If the weather is good, we'll visit the castle tomorrow.", "question": "What will they do if the weather is good?", "options": ["Stay inside", "Visit the castle", "Cancel the trip", "Go shopping"], "answer": 1},
    {"level": "B2", "topic": "Work", "script": "The meeting has been moved to three o'clock in the afternoon.", "translation": "The meeting has been moved to three o'clock in the afternoon.", "question": "When is the meeting now?", "options": ["At two", "At three", "At four", "At noon"], "answer": 1},
    {"level": "C1", "topic": "Society", "script": "It is widely argued that remote work reduces commuting stress.", "translation": "It is widely argued that remote work reduces commuting stress.", "question": "What benefit of remote work is mentioned?", "options": ["Higher salaries", "Less commuting stress", "Longer working hours", "Cheaper housing"], "answer": 1},
    {"level": "C2", "topic": "Abstract", "script": "His argument, however persuasive, rests on a questionable assumption.", "translation": "His argument, however persuasive, rests on a questionable assumption.", "question": "What does the speaker say about his argument?", "options": ["It is completely sound", "It rests on a questionable assumption", "It is irrelevant", "It was never made"], "answer": 1},
]
