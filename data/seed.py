"""Populate the database with the starter curriculum, achievements and demo data.

``seed_all`` is idempotent: it only runs when no courses exist yet.
"""
import json
from datetime import datetime, timedelta

from models import (
    db,
    Course,
    Lesson,
    Achievement,
    User,
    Post,
    Comment,
    PostLike,
    UserLesson,
    ActivityLog,
)
from constants import LANGUAGES, LEVELS, MODULE_TYPES
from data.content import VOCABULARY, GRAMMAR, SHADOWING, LISTENING

LEVEL_THEME = {
    "A1": ("First Steps", "🌱"),
    "A2": ("Everyday Life", "☀️"),
    "B1": ("Going Deeper", "🌊"),
    "B2": ("Fluency Lab", "⚡"),
    "C1": ("Nuance & Style", "🎭"),
    "C2": ("Mastery", "👑"),
}

MODULE_TITLE = {
    "vocabulary": "Vocabulary Builder",
    "grammar": "Grammar Patterns",
    "shadowing": "Shadowing Studio",
    "listening": "Listening Lab",
}

SOURCE = {
    "vocabulary": VOCABULARY,
    "grammar": GRAMMAR,
    "shadowing": SHADOWING,
    "listening": LISTENING,
}

LEVEL_ORDER = [l["code"] for l in LEVELS]
MODULE_ORDER = [m["code"] for m in MODULE_TYPES]

ACHIEVEMENTS = [
    {"code": "first_steps", "title": "First Steps", "description": "Complete your very first lesson.", "icon": "👣", "category": "Milestones", "metric": "lessons", "threshold": 1},
    {"code": "getting_warm", "title": "Getting Warm", "description": "Complete 5 lessons.", "icon": "🔥", "category": "Milestones", "metric": "lessons", "threshold": 5},
    {"code": "dedicated", "title": "Dedicated Learner", "description": "Complete 15 lessons.", "icon": "📘", "category": "Milestones", "metric": "lessons", "threshold": 15},
    {"code": "xp_100", "title": "Century Club", "description": "Earn 100 XP.", "icon": "💯", "category": "Experience", "metric": "xp", "threshold": 100},
    {"code": "xp_500", "title": "XP Hunter", "description": "Earn 500 XP.", "icon": "🏆", "category": "Experience", "metric": "xp", "threshold": 500},
    {"code": "xp_1500", "title": "Polyglot Power", "description": "Earn 1500 XP.", "icon": "🌟", "category": "Experience", "metric": "xp", "threshold": 1500},
    {"code": "streak_3", "title": "On a Roll", "description": "Keep a 3-day streak.", "icon": "📅", "category": "Consistency", "metric": "streak", "threshold": 3},
    {"code": "streak_7", "title": "Week Warrior", "description": "Keep a 7-day streak.", "icon": "🗓️", "category": "Consistency", "metric": "streak", "threshold": 7},
    {"code": "streak_30", "title": "Unstoppable", "description": "Keep a 30-day streak.", "icon": "⚡", "category": "Consistency", "metric": "streak", "threshold": 30},
    {"code": "social", "title": "Community Voice", "description": "Share your first community post.", "icon": "💬", "category": "Community", "metric": "posts", "threshold": 1},
    {"code": "social_5", "title": "Discussion Starter", "description": "Share 5 community posts.", "icon": "📣", "category": "Community", "metric": "posts", "threshold": 5},
    {"code": "grinder", "title": "Study Grinder", "description": "Accumulate 120 minutes of study.", "icon": "⏱️", "category": "Effort", "metric": "minutes", "threshold": 120},
]

DEMO_USERS = [
    {"username": "demo", "email": "demo@linguaflow.app", "password": "demo1234", "target_language": "ja", "level": "A1", "avatar": "🦊", "bio": "Chasing fluency one lesson at a time.", "xp": 240, "streak": 4, "progress": 4},
    {"username": "yuki", "email": "yuki@linguaflow.app", "password": "demo1234", "target_language": "en", "level": "B2", "avatar": "🐼", "bio": "Tokyo → world. Learning English every day.", "xp": 1820, "streak": 12, "progress": 6},
    {"username": "minjun", "email": "minjun@linguaflow.app", "password": "demo1234", "target_language": "ja", "level": "B1", "avatar": "🐯", "bio": "K-drama subtitles, no more!", "xp": 960, "streak": 6, "progress": 5},
    {"username": "sofia", "email": "sofia@linguaflow.app", "password": "demo1234", "target_language": "ko", "level": "A2", "avatar": "🦉", "bio": "Seoul-bound in six months.", "xp": 430, "streak": 3, "progress": 3},
    {"username": "kenji", "email": "kenji@linguaflow.app", "password": "demo1234", "target_language": "zh", "level": "A2", "avatar": "🐲", "bio": "Mandarin for business travel.", "xp": 610, "streak": 5, "progress": 4},
]

DEMO_POSTS = [
    {"author": "yuki", "lang": "en", "title": "How do you stay motivated on long streaks?", "body": "I'm on day 12 and the novelty is wearing off. What keeps you coming back every single day? I've started pairing my lessons with my morning coffee which helps a lot."},
    {"author": "minjun", "lang": "ja", "title": "Shadowing changed my Japanese accent", "body": "I used to sound like a textbook. Ten minutes of shadowing the Listening Lab every day for a month and my colleagues actually noticed. Highly recommend recording yourself and comparing."},
    {"author": "sofia", "lang": "ko", "title": "Best order to learn Hangul vs vocabulary?", "body": "Should I drill the alphabet first or dive straight into words? I keep flip-flopping between the two and would love a study plan that sticks."},
    {"author": "kenji", "lang": "zh", "title": "Tones are finally clicking 🎵", "body": "Marking the tone on every single new word I add to my flashcards made a huge difference. Sharing in case it helps another beginner."},
]


def seed_all():
    """Create the starter content. Safe to call on every startup."""
    if Course.query.first() is not None:
        return
    _seed_courses()
    _seed_achievements()
    _seed_demo_users()
    db.session.commit()


def _seed_courses():
    for lang in LANGUAGES:
        code = lang["code"]
        for li, lv in enumerate(LEVEL_ORDER):
            items_by_module = {}
            total = 0
            for mtype in MODULE_ORDER:
                bank = SOURCE[mtype].get(code, [])
                items = [i for i in bank if i.get("level") == lv]
                items_by_module[mtype] = items
                total += len(items)
            if total == 0:
                continue

            theme_name, _ = LEVEL_THEME[lv]
            level_name = next(l["name"] for l in LEVELS if l["code"] == lv)
            course = Course(
                language_code=code,
                level=lv,
                title=f"{lang['name']} · {lv} {theme_name}",
                subtitle=f"{level_name} · {lang['native']}",
                description=(
                    f"{lang['flag']} Build {lang['name']} from the ground up at the "
                    f"{level_name} ({lv}) level with vocabulary, grammar, shadowing "
                    f"and listening practice."
                ),
                emoji=lang["flag"],
                order_index=li,
            )
            db.session.add(course)
            db.session.flush()

            for oi, mtype in enumerate(MODULE_ORDER):
                items = items_by_module[mtype]
                if not items:
                    continue
                db.session.add(
                    Lesson(
                        course_id=course.id,
                        title=MODULE_TITLE[mtype],
                        module_type=mtype,
                        summary=items[0].get("topic", ""),
                        order_index=oi,
                        xp_reward=20 + li * 10,
                        est_minutes=3 + len(items),
                        content=json.dumps({"items": items}),
                    )
                )
    db.session.commit()


def _seed_achievements():
    for spec in ACHIEVEMENTS:
        db.session.add(Achievement(**spec))
    db.session.commit()


def _seed_demo_users():
    users = {}
    for spec in DEMO_USERS:
        user = User(
            username=spec["username"],
            email=spec["email"],
            target_language=spec["target_language"],
            level=spec["level"],
            avatar=spec["avatar"],
            bio=spec["bio"],
            xp=spec["xp"],
            streak=spec["streak"],
        )
        user.set_password(spec["password"])
        db.session.add(user)
        users[spec["username"]] = user
    db.session.flush()

    # Enroll every demo user in a handful of lessons in their target language.
    for spec in DEMO_USERS:
        user = users[spec["username"]]
        lessons = (
            Lesson.query.join(Course)
            .filter(Course.language_code == spec["target_language"])
            .order_by(Course.level, Lesson.order_index)
            .limit(8)
            .all()
        )
        done = spec["progress"]
        for idx, lesson in enumerate(lessons):
            if idx < done:
                status, score = "completed", 82 + (idx * 3) % 16
            elif idx == done:
                status, score = "in_progress", 0
            else:
                status, score = "not_started", 0
            db.session.add(
                UserLesson(
                    user_id=user.id,
                    lesson_id=lesson.id,
                    status=status,
                    score=score,
                    attempts=1 if status != "not_started" else 0,
                    completed_at=datetime.utcnow() if status == "completed" else None,
                )
            )

    # Recent activity for the primary demo account so charts show a trend.
    demo = users["demo"]
    for d in range(14):
        if d % 4 == 3:
            continue
        day = datetime.utcnow() - timedelta(days=13 - d)
        db.session.add(ActivityLog(user_id=demo.id, kind="xp", amount=15 + (d * 7) % 40, detail="Practice", created_at=day))
        db.session.add(ActivityLog(user_id=demo.id, kind="study", amount=6 + (d * 5) % 18, detail="Study session", created_at=day))

    # Community feed.
    posts = []
    for i, spec in enumerate(DEMO_POSTS):
        post = Post(
            user_id=users[spec["author"]].id,
            title=spec["title"],
            body=spec["body"],
            language_code=spec["lang"],
            created_at=datetime.utcnow() - timedelta(hours=5 * (i + 1)),
        )
        db.session.add(post)
        posts.append(post)
    db.session.flush()

    for liker in ["yuki", "minjun", "sofia"]:
        db.session.add(PostLike(post_id=posts[0].id, user_id=users[liker].id))
    db.session.add(PostLike(post_id=posts[1].id, user_id=users["demo"].id))

    db.session.add(Comment(post_id=posts[0].id, user_id=users["minjun"].id, body="Habit stacking works for me — I study right after lunch, same time every day."))
    db.session.add(Comment(post_id=posts[0].id, user_id=users["kenji"].id, body="The weekly streak chart on the Progress page is weirdly addictive. Seeing the gap makes me not want to break it."))
    db.session.add(Comment(post_id=posts[2].id, user_id=users["yuki"].id, body="Learn Hangul first — it only takes a weekend and unlocks everything else."))
