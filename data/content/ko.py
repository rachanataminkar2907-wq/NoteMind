"""Korean (한국어) learning content for the LinguaFlow curriculum."""

LANG_CODE = "ko"

VOCABULARY = [
    {"level": "A1", "topic": "Greetings", "term": "안녕하세요", "reading": "annyeonghaseyo", "meaning": "Hello", "example": "안녕하세요, 만나서 반갑습니다. — Hello, nice to meet you."},
    {"level": "A1", "topic": "Numbers", "term": "하나", "reading": "hana", "meaning": "one", "example": "하나, 둘, 셋. — One, two, three."},
    {"level": "A1", "topic": "Food", "term": "밥", "reading": "bap", "meaning": "rice / meal", "example": "밥을 먹어요. — I eat a meal."},
    {"level": "A2", "topic": "Directions", "term": "왼쪽", "reading": "oenjjok", "meaning": "left (side)", "example": "왼쪽으로 가세요. — Please go to the left."},
    {"level": "A2", "topic": "Daily life", "term": "약속", "reading": "yaksok", "meaning": "appointment / promise", "example": "친구와 약속이 있어요. — I have an appointment with a friend."},
    {"level": "A2", "topic": "Weather", "term": "비", "reading": "bi", "meaning": "rain", "example": "오늘 비가 와요. — It rains today."},
    {"level": "B1", "topic": "Work", "term": "회의", "reading": "hoeui", "meaning": "meeting", "example": "오후에 회의가 있습니다. — There is a meeting in the afternoon."},
    {"level": "B1", "topic": "Travel", "term": "예약하다", "reading": "yeyakhada", "meaning": "to reserve / to book", "example": "호텔을 미리 예약했어요. — I booked the hotel in advance."},
    {"level": "B2", "topic": "Opinions", "term": "찬성하다", "reading": "chanseonghada", "meaning": "to agree / to be in favor", "example": "저는 그 제안에 찬성합니다. — I agree with that proposal."},
    {"level": "B2", "topic": "Culture", "term": "전통", "reading": "jeontong", "meaning": "tradition", "example": "한국의 전통을 배우고 싶어요. — I want to learn about Korean traditions."},
    {"level": "C1", "topic": "Society", "term": "불평등", "reading": "bulpyeongdeung", "meaning": "inequality", "example": "사회적 불평등이 점점 심각해지고 있다. — Social inequality is becoming increasingly serious."},
    {"level": "C1", "topic": "Environment", "term": "지속 가능한", "reading": "jisok ganeunghan", "meaning": "sustainable", "example": "우리는 지속 가능한 발전을 추구해야 한다. — We must pursue sustainable development."},
    {"level": "C2", "topic": "Abstract concepts", "term": "모순", "reading": "mosun", "meaning": "contradiction", "example": "그의 주장에는 분명한 모순이 있다. — There is a clear contradiction in his argument."},
    {"level": "C2", "topic": "Nuance", "term": "역설적", "reading": "yeokseoljeok", "meaning": "paradoxical", "example": "역설적이게도 실패가 성공의 밑거름이 되었다. — Paradoxically, that failure became the foundation of success."},
]

GRAMMAR = [
    {"level": "A1", "topic": "Particles", "prompt": "저는 한국 사람__ . (I am Korean.)", "options": ["입니다", "습니다", "합니다", "없습니다"], "answer": 0, "explanation": "입니다 is the polite copula meaning to be, used to state identity after a noun."},
    {"level": "A1", "topic": "Object particles", "prompt": "밥__ 먹어요. (I eat rice.)", "options": ["을", "은", "이", "에"], "answer": 0, "explanation": "The object particle 을/를 marks the direct object; use 을 after a consonant-ending noun such as 밥."},
    {"level": "A2", "topic": "Past tense", "prompt": "어제 영화를 봤__ . (I watched a movie yesterday.)", "options": ["어요", "어서", "으면", "지만"], "answer": 0, "explanation": "봤어요 is the polite past tense of 보다 (to see/watch), formed with the 았/었 past marker."},
    {"level": "A2", "topic": "Connectors", "prompt": "비가 와__ 우산을 써요. (Because it rains, I use an umbrella.)", "options": ["서", "고", "면", "지만"], "answer": 0, "explanation": "The connective 서 (from 그래서) expresses cause or reason, so 오다 becomes 와서."},
    {"level": "B1", "topic": "Intentions", "prompt": "내일부터 운동하__ . (I am going to exercise from tomorrow.)", "options": ["려고 해요", "고 있어요", "았어요", "지 마세요"], "answer": 0, "explanation": "The pattern -(으)려고 하다 expresses a plan or intention, equivalent to be going to."},
    {"level": "B1", "topic": "Conditionals", "prompt": "시간이 있__ 같이 갈까요? (If you have time, shall we go together?)", "options": ["으면", "지만", "어서", "는데"], "answer": 0, "explanation": "The ending -(으)면 is the conditional form meaning if or when."},
    {"level": "B2", "topic": "Reported speech", "prompt": "친구가 내일 온__ 했어요. (My friend said he would come tomorrow.)", "options": ["다고", "라고", "냐고", "자고"], "answer": 0, "explanation": "For indirect quotation of a statement after a verb stem, use -다고 하다."},
    {"level": "C1", "topic": "Concession", "prompt": "그렇게 노력했__ 결과가 좋지 않았다. (Although he tried so hard, the result was not good.)", "options": ["음에도 불구하고", "기 때문에", "는 바람에", "자마자"], "answer": 0, "explanation": "The pattern -음/ㅁ에도 불구하고 expresses strong concession, meaning despite or in spite of."},
    {"level": "C2", "topic": "Emphasis", "prompt": "그 일은 상상조차 할 __ 없었다. (I could not even imagine such a thing.)", "options": ["수조차", "수가", "지는", "만도"], "answer": 0, "explanation": "The pattern -을/ㄹ 수조차 없다 emphasizes total impossibility, with 조차 adding even."},
]

SHADOWING = [
    {"level": "A1", "topic": "Self introduction", "text": "안녕하세요, 제 이름은 민수입니다.", "translation": "Hello, my name is Minsu.", "tip": "Keep the ㅅ sound in 안녕하세요 light and soft, almost like an s between vowels."},
    {"level": "A1", "topic": "Greetings", "text": "만나서 반갑습니다.", "translation": "Nice to meet you.", "tip": "Say 반갑습니다 smoothly as ban-gap-seum-ni-da without pausing between the syllables."},
    {"level": "A2", "topic": "Ordering food", "text": "여기 메뉴판 좀 주세요.", "translation": "Could I have the menu, please?", "tip": "Lengthen the first syllable in 여기 slightly and keep 좀 quick and casual."},
    {"level": "B1", "topic": "Making plans", "text": "주말에 시간 있으면 같이 영화 볼래요?", "translation": "If you have time this weekend, do you want to see a movie together?", "tip": "Link 있으면 and 같이 together as isseumyeon gachi with no break between the words."},
    {"level": "B2", "topic": "Sharing opinions", "text": "제 생각에는 그 결정이 현명했다고 봅니다.", "translation": "In my opinion, that decision was wise.", "tip": "Stress 현명 and let the ending 봅니다 fall calmly."},
    {"level": "C1", "topic": "Debate", "text": "양측의 입장을 모두 고려해야 한다고 생각합니다.", "translation": "I think we need to consider the positions of both sides.", "tip": "Keep an even rhythm and avoid rushing the long phrase 양측의 입장을."},
    {"level": "C2", "topic": "Nuance", "text": "그 표현은 미묘한 뉘앙스 차이를 담고 있습니다.", "translation": "That expression carries a subtle difference in nuance.", "tip": "Round your lips for the ㅟ sound and say 뉘앙스 as nwi-ang-seu."},
]

LISTENING = [
    {"level": "A1", "topic": "At the station", "script": "기차는 오전 아홉 시에 출발합니다.", "translation": "The train departs at 9 a.m.", "question": "When does the train depart?", "options": ["At 9 a.m.", "At 9 p.m.", "At 7 a.m.", "At noon"], "answer": 0},
    {"level": "A1", "topic": "Shopping", "script": "이 사과는 한 개에 천 원입니다.", "translation": "These apples are one thousand won each.", "question": "How much is one apple?", "options": ["1,000 won", "2,000 won", "100 won", "10,000 won"], "answer": 0},
    {"level": "A2", "topic": "Directions", "script": "여기서 왼쪽으로 가면 은행이 보여요.", "translation": "If you go left from here, you will see the bank.", "question": "Which direction should you go to find the bank?", "options": ["Left", "Right", "Straight", "Back"], "answer": 0},
    {"level": "B1", "topic": "Weather forecast", "script": "내일 오후에는 비가 그치고 맑아지겠습니다.", "translation": "Tomorrow afternoon the rain will stop and it will clear up.", "question": "What will the weather be like tomorrow afternoon?", "options": ["It will clear up", "It will snow", "It will stay rainy", "It will be windy"], "answer": 0},
    {"level": "B2", "topic": "Work", "script": "회의 시간이 세 시에서 네 시로 변경되었습니다.", "translation": "The meeting time has been changed from three o'clock to four o'clock.", "question": "What is the new meeting time?", "options": ["4 o'clock", "3 o'clock", "5 o'clock", "2 o'clock"], "answer": 0},
    {"level": "C1", "topic": "Culture", "script": "이번 전시는 현대 미술의 흐름을 한눈에 보여 줍니다.", "translation": "This exhibition shows the trends of modern art at a glance.", "question": "What does the exhibition mainly show?", "options": ["Trends in modern art", "Traditional music", "Local cuisine", "Ancient history"], "answer": 0},
    {"level": "C2", "topic": "Environment", "script": "정부는 탄소 배출을 절반으로 줄이는 방안을 검토 중입니다.", "translation": "The government is reviewing a plan to halve carbon emissions.", "question": "What is the government reviewing?", "options": ["A plan to halve carbon emissions", "A plan to raise taxes", "A new subway line", "An energy subsidy"], "answer": 0},
]
