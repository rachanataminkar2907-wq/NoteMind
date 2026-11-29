"""Shared domain constants: languages, proficiency levels and learning modules."""

LANGUAGES = [
    {"code": "en", "name": "English", "native": "English", "flag": "🇬🇧", "greeting": "Hello"},
    {"code": "ja", "name": "Japanese", "native": "日本語", "flag": "🇯🇵", "greeting": "こんにちは"},
    {"code": "ko", "name": "Korean", "native": "한국어", "flag": "🇰🇷", "greeting": "안녕하세요"},
    {"code": "zh", "name": "Chinese", "native": "中文", "flag": "🇨🇳", "greeting": "你好"},
    {"code": "es", "name": "Spanish", "native": "Español", "flag": "🇪🇸", "greeting": "Hola"},
    {"code": "fr", "name": "French", "native": "Français", "flag": "🇫🇷", "greeting": "Bonjour"},
    {"code": "de", "name": "German", "native": "Deutsch", "flag": "🇩🇪", "greeting": "Hallo"},
    {"code": "ar", "name": "Arabic", "native": "العربية", "flag": "🇸🇦", "greeting": "مرحبا"},
]

LEVELS = [
    {"code": "A1", "name": "Beginner", "desc": "First words, greetings and survival phrases."},
    {"code": "A2", "name": "Elementary", "desc": "Everyday situations and simple conversations."},
    {"code": "B1", "name": "Intermediate", "desc": "Express opinions and handle familiar topics."},
    {"code": "B2", "name": "Upper Intermediate", "desc": "Fluent discussion of complex subjects."},
    {"code": "C1", "name": "Advanced", "desc": "Nuanced, spontaneous and precise expression."},
    {"code": "C2", "name": "Proficient", "desc": "Near-native mastery of the language."},
]

MODULE_TYPES = [
    {
        "code": "vocabulary",
        "name": "Vocabulary",
        "icon": "📚",
        "color": "#6366f1",
        "desc": "Spaced-repetition flashcards to lock words into memory.",
    },
    {
        "code": "grammar",
        "name": "Grammar",
        "icon": "✏️",
        "color": "#0ea5e9",
        "desc": "Pattern drills and quizzes that build sentence intuition.",
    },
    {
        "code": "shadowing",
        "name": "Oral Shadowing",
        "icon": "🎙️",
        "color": "#ec4899",
        "desc": "Listen and repeat out loud to perfect pronunciation.",
    },
    {
        "code": "listening",
        "name": "Listening",
        "icon": "🎧",
        "color": "#f59e0b",
        "desc": "Train your ear with audio comprehension tasks.",
    },
]

_LANG_BY_CODE = {l["code"]: l for l in LANGUAGES}
_LEVEL_BY_CODE = {l["code"]: l for l in LEVELS}
_MODULE_BY_CODE = {m["code"]: m for m in MODULE_TYPES}


def language(code):
    """Return the language metadata for a code, falling back to English."""
    return _LANG_BY_CODE.get(code, LANGUAGES[0])


def level(code):
    """Return the level metadata for a code, falling back to A1."""
    return _LEVEL_BY_CODE.get(code, LEVELS[0])


def module_type(code):
    """Return the module metadata for a code, falling back to vocabulary."""
    return _MODULE_BY_CODE.get(code, MODULE_TYPES[0])


def level_index(code):
    """Return the ordinal position (0-based) of a level code."""
    codes = [l["code"] for l in LEVELS]
    return codes.index(code) if code in codes else 0
