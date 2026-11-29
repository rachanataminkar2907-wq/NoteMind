"""Chinese (中文) learning content for the LinguaFlow curriculum."""

LANG_CODE = "zh"

VOCABULARY = [
    {"level": "A1", "topic": "Greetings", "term": "你好", "reading": "nǐ hǎo", "meaning": "hello", "example": "你好，很高兴认识你。 — Hello, nice to meet you."},
    {"level": "A1", "topic": "Numbers", "term": "三", "reading": "sān", "meaning": "three", "example": "我买了三个苹果。 — I bought three apples."},
    {"level": "A1", "topic": "Food", "term": "水", "reading": "shuǐ", "meaning": "water", "example": "请给我一杯水。 — Please give me a glass of water."},
    {"level": "A2", "topic": "Directions", "term": "左边", "reading": "zuǒ bian", "meaning": "left side", "example": "商店在马路的左边。 — The shop is on the left side of the road."},
    {"level": "A2", "topic": "Daily life", "term": "周末", "reading": "zhōumò", "meaning": "weekend", "example": "周末我想去看电影。 — I want to see a movie this weekend."},
    {"level": "A2", "topic": "Weather", "term": "下雨", "reading": "xià yǔ", "meaning": "to rain", "example": "外面正在下雨。 — It is raining outside."},
    {"level": "B1", "topic": "Work", "term": "面试", "reading": "miànshì", "meaning": "job interview", "example": "他明天要去公司面试。 — He is going to a job interview at the company tomorrow."},
    {"level": "B1", "topic": "Travel", "term": "预订", "reading": "yùdìng", "meaning": "to book / to reserve", "example": "我已经预订了酒店。 — I have already booked the hotel."},
    {"level": "B2", "topic": "Opinions", "term": "支持", "reading": "zhīchí", "meaning": "to support", "example": "我支持这个新的政策。 — I support this new policy."},
    {"level": "B2", "topic": "Culture", "term": "传统", "reading": "chuántǒng", "meaning": "tradition / traditional", "example": "春节是中国最重要的传统节日。 — The Spring Festival is China's most important traditional holiday."},
    {"level": "C1", "topic": "Society", "term": "不平等", "reading": "bù píngděng", "meaning": "inequality", "example": "社会不平等是一个复杂的问题。 — Social inequality is a complex problem."},
    {"level": "C1", "topic": "Environment", "term": "可持续", "reading": "kě chíxù", "meaning": "sustainable", "example": "我们需要可持续的发展模式。 — We need a sustainable model of development."},
    {"level": "C2", "topic": "Abstract concepts", "term": "矛盾", "reading": "máodùn", "meaning": "contradiction", "example": "他的说法前后矛盾。 — His statement is self-contradictory."},
    {"level": "C2", "topic": "Nuance", "term": "讽刺", "reading": "fěngcì", "meaning": "irony / sarcasm", "example": "这句话充满了讽刺意味。 — This sentence is full of irony."},
]

GRAMMAR = [
    {"level": "A1", "topic": "Measure words", "prompt": "我买了三__书。 (I bought three books.)", "options": ["本", "个", "张", "条"], "answer": 0, "explanation": "The measure word 本 is used for books and other bound volumes."},
    {"level": "A1", "topic": "Word order", "prompt": "Which sentence is correctly ordered? (I drink tea.)", "options": ["我喝茶。", "喝我茶。", "我茶喝。", "茶喝我。"], "answer": 0, "explanation": "Chinese follows Subject-Verb-Object order: 我 (subject) 喝 (verb) 茶 (object)."},
    {"level": "A2", "topic": "Aspect", "prompt": "我吃__北京烤鸭。 (I have eaten Beijing roast duck.)", "options": ["过", "着", "在", "掉"], "answer": 0, "explanation": "The particle 过 marks a past experience, meaning to have done something before."},
    {"level": "A2", "topic": "Comparisons", "prompt": "他__我高。 (He is taller than me.)", "options": ["比", "跟", "和", "给"], "answer": 0, "explanation": "The preposition 比 forms comparisons: A 比 B + adjective means A is more something than B."},
    {"level": "B1", "topic": "Conditionals", "prompt": "如果明天不下雨，我们__去爬山。 (If it does not rain tomorrow, we will go hiking.)", "options": ["就", "也", "还", "再"], "answer": 0, "explanation": "In 如果...就... sentences, 就 introduces the result clause, equivalent to then."},
    {"level": "B1", "topic": "Complements", "prompt": "他说__很清楚。 (He speaks very clearly.)", "options": ["得", "的", "地", "着"], "answer": 0, "explanation": "The complement marker 得 links a verb to a description of how it is done (verb + 得 + adverbial)."},
    {"level": "B2", "topic": "Passive", "prompt": "这件事__他发现了。 (This matter was discovered by him.)", "options": ["被", "由", "让", "使"], "answer": 0, "explanation": "The passive marker 被 introduces the agent in a passive sentence: 被 + agent + verb."},
    {"level": "C1", "topic": "Concession", "prompt": "__他非常努力，仍然没有成功。 (Although he worked very hard, he still did not succeed.)", "options": ["尽管", "因为", "只要", "既然"], "answer": 0, "explanation": "尽管 introduces a concessive clause meaning although or even though."},
    {"level": "C2", "topic": "Rhetorical nuance", "prompt": "__他不是不知道。 (It is not that he does not know.)", "options": ["并非", "既然", "即使", "宁可"], "answer": 0, "explanation": "并非 means it is not that or by no means, a formal written negation often used for emphasis."},
]

SHADOWING = [
    {"level": "A1", "topic": "Self introduction", "text": "你好，我叫小明。", "translation": "Hello, my name is Xiaoming.", "tip": "Both 你 and 好 are third tones; in 你好 the first changes to second tone, so say ní hǎo."},
    {"level": "A1", "topic": "Greetings", "text": "很高兴认识你。", "translation": "Nice to meet you.", "tip": "Keep 很 short and low; do not let it rise before 高兴."},
    {"level": "A2", "topic": "Ordering food", "text": "请给我看一下菜单。", "translation": "Please show me the menu.", "tip": "Say 一下 quickly and lightly, as it softens the request politely."},
    {"level": "B1", "topic": "Making plans", "text": "这个周末你有空的话，我们一起吃饭吧。", "translation": "If you are free this weekend, let us eat together.", "tip": "Pause briefly after the comma and keep the ending 吧 soft and friendly."},
    {"level": "B2", "topic": "Sharing opinions", "text": "我个人认为这个决定是明智的。", "translation": "Personally, I think this decision is wise.", "tip": "Stress 认为 and keep the final 的 light and unstressed."},
    {"level": "C1", "topic": "Debate", "text": "我们应该考虑双方的立场。", "translation": "We should consider the positions of both sides.", "tip": "Keep an even rhythm and give 双方 (shuāngfāng) a clean, steady first tone."},
    {"level": "C2", "topic": "Nuance", "text": "这句话包含了微妙的语感差异。", "translation": "This sentence contains a subtle difference in nuance.", "tip": "Say 微妙 (wēimiào) crisply, with a high first tone on 微 and a falling tone on 妙."},
]

LISTENING = [
    {"level": "A1", "topic": "At the station", "script": "火车上午九点出发。", "translation": "The train departs at 9 a.m.", "question": "When does the train depart?", "options": ["At 9 a.m.", "At 9 p.m.", "At 7 a.m.", "At noon"], "answer": 0},
    {"level": "A1", "topic": "Shopping", "script": "这些苹果每个一毛钱。", "translation": "These apples are one jiao each.", "question": "How much is one apple?", "options": ["One jiao", "Two jiao", "One yuan", "Ten yuan"], "answer": 0},
    {"level": "A2", "topic": "Directions", "script": "从这里向左走，你会看到银行。", "translation": "Walk left from here and you will see the bank.", "question": "Which direction should you go to find the bank?", "options": ["Left", "Right", "Straight", "Back"], "answer": 0},
    {"level": "B1", "topic": "Weather forecast", "script": "明天下午雨会停，天气转晴。", "translation": "Tomorrow afternoon the rain will stop and the weather will clear up.", "question": "What will the weather be like tomorrow afternoon?", "options": ["It will clear up", "It will snow", "It will stay rainy", "It will be windy"], "answer": 0},
    {"level": "B2", "topic": "Work", "script": "会议时间从三点改到了四点。", "translation": "The meeting time has been changed from three o'clock to four o'clock.", "question": "What is the new meeting time?", "options": ["4 o'clock", "3 o'clock", "5 o'clock", "2 o'clock"], "answer": 0},
    {"level": "C1", "topic": "Culture", "script": "这次展览展示了现代艺术的发展趋势。", "translation": "This exhibition shows the development trends of modern art.", "question": "What does the exhibition mainly show?", "options": ["Trends in modern art", "Traditional music", "Local cuisine", "Ancient history"], "answer": 0},
    {"level": "C2", "topic": "Environment", "script": "政府正在研究将碳排放减半的方案。", "translation": "The government is studying a plan to halve carbon emissions.", "question": "What is the government reviewing?", "options": ["A plan to halve carbon emissions", "A plan to raise taxes", "A new subway line", "An energy subsidy"], "answer": 0},
]
