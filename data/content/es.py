"""Spanish learning content."""

LANG_CODE = "es"

VOCABULARY = [
    {"level": "A1", "topic": "Greetings", "term": "Hola", "reading": "OH-lah", "meaning": "Hello", "example": "Hola, ¿cómo estás? — Hello, how are you?"},
    {"level": "A1", "topic": "Greetings", "term": "Gracias", "reading": "GRAH-syahs", "meaning": "Thank you", "example": "Muchas gracias por tu ayuda. — Thank you very much for your help."},
    {"level": "A1", "topic": "Food", "term": "Agua", "reading": "AH-gwah", "meaning": "Water", "example": "Quiero un vaso de agua, por favor. — I want a glass of water, please."},
    {"level": "A2", "topic": "Work", "term": "Trabajo", "reading": "trah-BAH-hoh", "meaning": "Work / job", "example": "Mi trabajo empieza a las nueve. — My job starts at nine."},
    {"level": "A2", "topic": "Travel", "term": "Aeropuerto", "reading": "ah-eh-roh-PWEHR-toh", "meaning": "Airport", "example": "El avión llega al aeropuerto a las tres. — The plane arrives at the airport at three."},
    {"level": "A2", "topic": "Shopping", "term": "Precio", "reading": "PREH-syoh", "meaning": "Price", "example": "¿Cuál es el precio de esta camisa? — What is the price of this shirt?"},
    {"level": "B1", "topic": "Environment", "term": "Entorno", "reading": "ehn-TOHR-noh", "meaning": "Environment / surroundings", "example": "Debemos proteger el entorno natural. — We must protect the natural environment."},
    {"level": "B1", "topic": "Opinions", "term": "Opinión", "reading": "oh-pee-NYOHN", "meaning": "Opinion", "example": "En mi opinión, tienes razón. — In my opinion, you are right."},
    {"level": "B2", "topic": "Society", "term": "Desarrollo", "reading": "deh-sah-RROH-yoh", "meaning": "Development", "example": "El desarrollo económico trae nuevos desafíos. — Economic development brings new challenges."},
    {"level": "B2", "topic": "Challenges", "term": "Reto", "reading": "REH-toh", "meaning": "Challenge", "example": "Afrontar este reto requiere paciencia. — Facing this challenge requires patience."},
    {"level": "C1", "topic": "Bureaucracy", "term": "Burocracia", "reading": "boo-roh-KRAH-syah", "meaning": "Bureaucracy", "example": "La burocracia retrasó la aprobación del proyecto. — The bureaucracy delayed the approval of the project."},
    {"level": "C1", "topic": "Nuance", "term": "Matiz", "reading": "mah-TEES", "meaning": "Nuance / shade", "example": "Hay un matiz irónico en sus palabras. — There is an ironic nuance in his words."},
    {"level": "C2", "topic": "Literature", "term": "Efímero", "reading": "eh-FEE-meh-roh", "meaning": "Ephemeral / fleeting", "example": "La gloria es efímera y engañosa. — Glory is fleeting and deceptive."},
    {"level": "C2", "topic": "Culture", "term": "Idiosincrasia", "reading": "ee-dyoh-seen-KRAH-syah", "meaning": "Idiosyncrasy / distinctive character", "example": "La idiosincrasia del pueblo sorprende a los visitantes. — The idiosyncrasy of the people surprises visitors."},
]

GRAMMAR = [
    {"level": "A1", "topic": "Articles", "prompt": "__ casa es grande.", "options": ["El", "La", "Los", "Las"], "answer": 1, "explanation": "The noun 'casa' is feminine and singular, so it takes the definite article 'la'."},
    {"level": "A1", "topic": "Ser and estar", "prompt": "María __ profesora.", "options": ["está", "es", "son", "están"], "answer": 1, "explanation": "Use 'ser' for professions and permanent identity; 'es' is the third-person singular form."},
    {"level": "A2", "topic": "Past tense", "prompt": "Ayer yo __ al cine.", "options": ["voy", "fui", "iré", "iba"], "answer": 1, "explanation": "A completed action in the past with 'ayer' uses the preterite: 'fui'."},
    {"level": "A2", "topic": "Prepositions", "prompt": "Este regalo es __ ti.", "options": ["por", "para", "de", "en"], "answer": 1, "explanation": "'Para' expresses the recipient or purpose, so 'es para ti' means 'it is for you'."},
    {"level": "B1", "topic": "Subjunctive", "prompt": "Espero que __ bien.", "options": ["estás", "estés", "esté", "estar"], "answer": 1, "explanation": "After expressions of wish like 'espero que', the present subjunctive is used: 'estés'."},
    {"level": "B1", "topic": "Conditional", "prompt": "Si tuviera dinero, __ una casa.", "options": ["compro", "compraría", "compré", "compre"], "answer": 1, "explanation": "Hypothetical conditions use the imperfect subjunctive in the 'si' clause and the conditional in the main clause."},
    {"level": "B2", "topic": "Perfect tenses", "prompt": "Si __ más temprano, habríamos llegado a tiempo.", "options": ["salimos", "saliéramos", "saldremos", "salíamos"], "answer": 1, "explanation": "Third conditional sentences use the imperfect subjunctive in the 'si' clause with the conditional perfect in the main clause."},
    {"level": "C1", "topic": "Impersonal se", "prompt": "__ venden pisos en el centro.", "options": ["Se", "Le", "Lo", "Les"], "answer": 0, "explanation": "The impersonal 'se' is used to make general statements without naming an agent, as in 'se venden pisos'."},
    {"level": "C2", "topic": "Subjunctive nuance", "prompt": "Por más que __ insistido, no cambió de opinión.", "options": ["haya", "ha", "había", "hubiera"], "answer": 0, "explanation": "Concessive 'por más que' triggers the subjunctive; the present perfect subjunctive 'haya insistido' fits the nuance."},
]

SHADOWING = [
    {"level": "A1", "topic": "Self introduction", "text": "Me llamo Ana y soy de Madrid.", "translation": "My name is Ana and I am from Madrid.", "tip": "Link the words smoothly and stress the second syllable of 'Madrid'."},
    {"level": "A1", "topic": "Directions", "text": "¿Dónde está la estación, por favor?", "translation": "Where is the station, please?", "tip": "Keep the 'd' in 'dónde' soft and let the question rise at the end."},
    {"level": "A2", "topic": "At a restaurant", "text": "Quisiera una mesa para dos personas.", "translation": "I would like a table for two people.", "tip": "Make the 'r' in 'Quisiera' a single soft tap, not a trill."},
    {"level": "B1", "topic": "Opinions", "text": "En mi opinión, deberíamos reciclar más.", "translation": "In my opinion, we should recycle more.", "tip": "Stress 'más' at the end and pause briefly after 'opinión'."},
    {"level": "B2", "topic": "Argumentation", "text": "Aunque parezca difícil, vale la pena intentarlo.", "translation": "Even though it seems difficult, it is worth trying.", "tip": "Keep the subjunctive 'parezca' crisp and link 'pena' to 'intentarlo'."},
    {"level": "C1", "topic": "Presentation", "text": "Permítanme exponer brevemente los objetivos de la propuesta.", "translation": "Allow me to briefly outline the objectives of the proposal.", "tip": "Maintain an even, formal rhythm and stress 'brevemente' on the third syllable."},
    {"level": "C2", "topic": "Idioms", "text": "No hay mal que por bien no venga.", "translation": "Every cloud has a silver lining.", "tip": "Deliver it as one flowing phrase, lightly stressing 'mal' and 'bien'."},
]

LISTENING = [
    {"level": "A1", "topic": "At the station", "script": "El tren sale a las siete y media de la mañana.", "translation": "The train leaves at seven thirty in the morning.", "question": "What time does the train leave?", "options": ["At seven o'clock", "At seven thirty", "At eight thirty", "At six thirty"], "answer": 1},
    {"level": "A1", "topic": "At the café", "script": "Un café con leche, por favor. Y un croissant.", "translation": "A coffee with milk, please. And a croissant.", "question": "What does the customer order?", "options": ["Water and cake", "Coffee with milk and a croissant", "Tea and bread", "Juice and a sandwich"], "answer": 1},
    {"level": "A2", "topic": "Weather", "script": "Mañana va a llover, así que llévate el paraguas.", "translation": "Tomorrow it's going to rain, so take your umbrella.", "question": "What is the weather going to be like tomorrow?", "options": ["Sunny", "Snowy", "Rainy", "Windy"], "answer": 2},
    {"level": "B1", "topic": "Work", "script": "La reunión se ha aplazado hasta el jueves por la tarde.", "translation": "The meeting has been postponed until Thursday afternoon.", "question": "When will the meeting take place?", "options": ["Thursday morning", "Thursday afternoon", "Tuesday afternoon", "Friday morning"], "answer": 1},
    {"level": "B2", "topic": "News", "script": "El gobierno anunció nuevas medidas para reducir las emisiones de carbono.", "translation": "The government announced new measures to reduce carbon emissions.", "question": "What did the government announce?", "options": ["New taxes on fuel", "Measures to reduce carbon emissions", "A ban on cars", "A new energy company"], "answer": 1},
    {"level": "C1", "topic": "Lecture", "script": "A pesar de la escasez de recursos, el equipo logró completar la investigación a tiempo.", "translation": "Despite the scarcity of resources, the team managed to complete the research on time.", "question": "What did the team manage to do?", "options": ["Reduce their resources", "Complete the research on time", "Delay the research", "Find more resources"], "answer": 1},
    {"level": "C2", "topic": "Debate", "script": "Si bien su argumento es sólido, adolece de una falta de evidencia empírica concluyente.", "translation": "Although his argument is solid, it suffers from a lack of conclusive empirical evidence.", "question": "What criticism is made of the argument?", "options": ["It is too long", "It lacks conclusive empirical evidence", "It is too emotional", "It contradicts itself"], "answer": 1},
]
