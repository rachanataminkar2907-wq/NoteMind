"""French learning content."""

LANG_CODE = "fr"

VOCABULARY = [
    {"level": "A1", "topic": "Greetings", "term": "Bonjour", "reading": "bohn-ZHOOR", "meaning": "Hello / Good morning", "example": "Bonjour, comment allez-vous ? — Hello, how are you?"},
    {"level": "A1", "topic": "Greetings", "term": "Merci", "reading": "mehr-SEE", "meaning": "Thank you", "example": "Merci beaucoup pour votre aide. — Thank you very much for your help."},
    {"level": "A1", "topic": "Food", "term": "Eau", "reading": "oh", "meaning": "Water", "example": "Je voudrais un verre d'eau, s'il vous plaît. — I would like a glass of water, please."},
    {"level": "A2", "topic": "Work", "term": "Travail", "reading": "trah-VAH-y", "meaning": "Work / job", "example": "Mon travail commence à neuf heures. — My job starts at nine."},
    {"level": "A2", "topic": "Travel", "term": "Aéroport", "reading": "ah-eh-roh-POHR", "meaning": "Airport", "example": "L'avion arrive à l'aéroport à trois heures. — The plane arrives at the airport at three."},
    {"level": "A2", "topic": "Shopping", "term": "Prix", "reading": "pree", "meaning": "Price", "example": "Quel est le prix de cette chemise ? — What is the price of this shirt?"},
    {"level": "B1", "topic": "Environment", "term": "Environnement", "reading": "ahn-vee-rohn-MAHN", "meaning": "Environment", "example": "Nous devons protéger l'environnement naturel. — We must protect the natural environment."},
    {"level": "B1", "topic": "Opinions", "term": "Avis", "reading": "ah-VEE", "meaning": "Opinion", "example": "À mon avis, tu as raison. — In my opinion, you are right."},
    {"level": "B2", "topic": "Society", "term": "Développement", "reading": "day-vlohp-MAHN", "meaning": "Development", "example": "Le développement économique apporte de nouveaux défis. — Economic development brings new challenges."},
    {"level": "B2", "topic": "Challenges", "term": "Défi", "reading": "day-FEE", "meaning": "Challenge", "example": "Relever ce défi demande de la patience. — Facing this challenge requires patience."},
    {"level": "C1", "topic": "Bureaucracy", "term": "Bureaucratie", "reading": "bew-roh-krah-SEE", "meaning": "Bureaucracy", "example": "La bureaucratie a retardé l'approbation du projet. — The bureaucracy delayed the approval of the project."},
    {"level": "C1", "topic": "Nuance", "term": "Nuance", "reading": "nwee-AHNS", "meaning": "Nuance / shade", "example": "Il y a une nuance ironique dans ses propos. — There is an ironic nuance in his words."},
    {"level": "C2", "topic": "Literature", "term": "Éphémère", "reading": "ay-fay-MEHR", "meaning": "Ephemeral / fleeting", "example": "La gloire est éphémère et trompeuse. — Glory is fleeting and deceptive."},
    {"level": "C2", "topic": "Culture", "term": "Idiosyncrasie", "reading": "ee-dyoh-sahn-krah-ZEE", "meaning": "Idiosyncrasy / distinctive character", "example": "L'idiosyncrasie de ce peuple surprend les visiteurs. — The idiosyncrasy of this people surprises visitors."},
]

GRAMMAR = [
    {"level": "A1", "topic": "Articles", "prompt": "__ maison est grande.", "options": ["Le", "La", "Les", "Un"], "answer": 1, "explanation": "The noun 'maison' is feminine and singular, so it takes the definite article 'la'."},
    {"level": "A1", "topic": "Être", "prompt": "Marie __ professeur.", "options": ["est", "es", "sont", "êtes"], "answer": 0, "explanation": "The verb 'être' in the third-person singular is 'est'."},
    {"level": "A2", "topic": "Past tense", "prompt": "Hier, je __ au cinéma.", "options": ["vais", "suis allé", "irai", "allais"], "answer": 1, "explanation": "A completed past action uses the passé composé; 'aller' takes 'être' as its auxiliary, giving 'suis allé'."},
    {"level": "A2", "topic": "Prepositions", "prompt": "Ce cadeau est __ toi.", "options": ["pour", "par", "à", "de"], "answer": 0, "explanation": "'Pour' expresses the intended recipient, so 'c'est pour toi' means 'it is for you'."},
    {"level": "B1", "topic": "Subjunctive", "prompt": "Je veux que tu __ à l'heure.", "options": ["es", "sois", "être", "seras"], "answer": 1, "explanation": "After expressions of will like 'je veux que', the present subjunctive is used: 'sois'."},
    {"level": "B1", "topic": "Conditional", "prompt": "Si j'avais de l'argent, j'__ une maison.", "options": ["achète", "achèterais", "achetai", "achetais"], "answer": 1, "explanation": "Hypothetical conditions use the imperfect in the 'si' clause and the conditional in the main clause: 'achèterais'."},
    {"level": "B2", "topic": "Perfect tenses", "prompt": "Si nous __ plus tôt, nous aurions évité les embouteillages.", "options": ["partions", "étions partis", "partirons", "partirions"], "answer": 1, "explanation": "Third conditional sentences use the pluperfect ('plus-que-parfait') in the 'si' clause with the conditional perfect in the main clause."},
    {"level": "C1", "topic": "Impersonal on", "prompt": "__ construit de nouveaux logements en banlieue.", "options": ["On", "Il", "Nous", "Cela"], "answer": 0, "explanation": "The indefinite pronoun 'on' is used for general statements without naming an agent, as in 'on construit'."},
    {"level": "C2", "topic": "Subjunctive nuance", "prompt": "Quoi qu'il __ fait, personne ne l'a cru.", "options": ["ait", "a", "avait", "aurait"], "answer": 0, "explanation": "Concessive 'quoi que' triggers the subjunctive; the past subjunctive 'ait fait' fits the nuance."},
]

SHADOWING = [
    {"level": "A1", "topic": "Self introduction", "text": "Je m'appelle Ana et je viens de Paris.", "translation": "My name is Ana and I come from Paris.", "tip": "Drop the final consonants in 'viens' and 'Paris' for a natural French rhythm."},
    {"level": "A1", "topic": "Directions", "text": "Où est la gare, s'il vous plaît ?", "translation": "Where is the station, please?", "tip": "Pronounce 'gare' with a soft rolled 'r' and let the intonation rise at the question."},
    {"level": "A2", "topic": "At a restaurant", "text": "Je voudrais une table pour deux personnes.", "translation": "I would like a table for two people.", "tip": "Link 'voudrais' to 'une' and keep the nasal sound in 'une'."},
    {"level": "B1", "topic": "Opinions", "text": "À mon avis, nous devrions recycler davantage.", "translation": "In my opinion, we should recycle more.", "tip": "Stress the final syllable of 'davantage' and pause after 'avis'."},
    {"level": "B2", "topic": "Argumentation", "text": "Même si cela semble difficile, cela vaut la peine d'essayer.", "translation": "Even though it seems difficult, it is worth trying.", "tip": "Blend 'vaut la peine' smoothly and keep the 'e' in 'semble' short."},
    {"level": "C1", "topic": "Presentation", "text": "Permettez-moi de présenter brièvement les objectifs de la proposition.", "translation": "Allow me to briefly present the objectives of the proposal.", "tip": "Maintain an even, formal rhythm and keep the nasal vowels in 'brièvement'."},
    {"level": "C2", "topic": "Idioms", "text": "Il n'y a pas de fumée sans feu.", "translation": "There is no smoke without fire.", "tip": "Deliver it as one flowing phrase, linking 'pas de' into a single unit."},
]

LISTENING = [
    {"level": "A1", "topic": "At the station", "script": "Le train part à sept heures et demie du matin.", "translation": "The train leaves at seven thirty in the morning.", "question": "What time does the train leave?", "options": ["At seven o'clock", "At seven thirty", "At eight thirty", "At six thirty"], "answer": 1},
    {"level": "A1", "topic": "At the café", "script": "Un café au lait, s'il vous plaît. Et un croissant.", "translation": "A coffee with milk, please. And a croissant.", "question": "What does the customer order?", "options": ["Water and cake", "Coffee with milk and a croissant", "Tea and bread", "Juice and a sandwich"], "answer": 1},
    {"level": "A2", "topic": "Weather", "script": "Demain il va pleuvoir, alors prends ton parapluie.", "translation": "Tomorrow it's going to rain, so take your umbrella.", "question": "What is the weather going to be like tomorrow?", "options": ["Sunny", "Snowy", "Rainy", "Windy"], "answer": 2},
    {"level": "B1", "topic": "Work", "script": "La réunion a été reportée à jeudi après-midi.", "translation": "The meeting was postponed to Thursday afternoon.", "question": "When will the meeting take place?", "options": ["Thursday morning", "Thursday afternoon", "Tuesday afternoon", "Friday morning"], "answer": 1},
    {"level": "B2", "topic": "News", "script": "Le gouvernement a annoncé de nouvelles mesures pour réduire les émissions de carbone.", "translation": "The government announced new measures to reduce carbon emissions.", "question": "What did the government announce?", "options": ["New taxes on fuel", "Measures to reduce carbon emissions", "A ban on cars", "A new energy company"], "answer": 1},
    {"level": "C1", "topic": "Lecture", "script": "Malgré le manque de ressources, l'équipe a réussi à terminer la recherche à temps.", "translation": "Despite the lack of resources, the team managed to finish the research on time.", "question": "What did the team manage to do?", "options": ["Reduce their resources", "Finish the research on time", "Delay the research", "Find more resources"], "answer": 1},
    {"level": "C2", "topic": "Debate", "script": "Bien que son argument soit solide, il souffre d'un manque de preuves empiriques concluantes.", "translation": "Although his argument is solid, it suffers from a lack of conclusive empirical evidence.", "question": "What criticism is made of the argument?", "options": ["It is too long", "It lacks conclusive empirical evidence", "It is too emotional", "It contradicts itself"], "answer": 1},
]
