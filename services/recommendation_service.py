"""Personalised learning-path recommendations.

The recommender blends several signals:

1. **Continuity** – finish the next lesson in a course you already started.
2. **Weakness**   – practise the module type with your lowest average score.
3. **Level fit**  – prefer courses matching your declared target language/level.
4. **Variety**    – round out the plan with a different module type.
"""
from models import Course, Lesson, UserLesson
from services import progress_service


def _lesson_progress(user):
    return progress_service.get_progress_map(user)


def recommend_lessons(user, limit=5):
    """Return an ordered list of recommended lessons with a reason string."""
    progress = _lesson_progress(user)
    completed_ids = {lid for lid, p in progress.items() if p.status == "completed"}

    courses = (
        Course.query.filter_by(language_code=user.target_language, level=user.level).all()
    )
    if not courses:
        courses = Course.query.filter_by(language_code=user.target_language).all()
    if not courses:
        courses = Course.query.all()

    stats = progress_service.user_stats(user)
    module_stats = stats["module_stats"]
    weakest = min(
        ("vocabulary", "grammar", "shadowing", "listening"),
        key=lambda m: module_stats.get(m, {}).get("avg_score", 0),
    )

    recommendations = []
    seen = set()

    # 1. Continue an in-progress course (the very next unfinished lesson).
    for course in courses:
        for lesson in course.lessons:
            row = progress.get(lesson.id)
            if row and row.status == "in_progress" and lesson.id not in completed_ids:
                recommendations.append((lesson, "Continue where you left off"))
                seen.add(lesson.id)
                break

    # 2. Practise the weakest module type.
    for course in courses:
        for lesson in course.lessons:
            if lesson.id in seen or lesson.id in completed_ids:
                continue
            if lesson.module_type == weakest:
                recommendations.append((lesson, f"Strengthen your {weakest} skills"))
                seen.add(lesson.id)
                break

    # 3. Next unfinished lessons by order.
    for course in courses:
        for lesson in course.lessons:
            if len(recommendations) >= limit:
                break
            if lesson.id in seen or lesson.id in completed_ids:
                continue
            recommendations.append((lesson, "Next in your level"))
            seen.add(lesson.id)

    # 4. Fallback: any lesson in the target language.
    if len(recommendations) < limit:
        for lesson in Lesson.query.join(Course).filter(
            Course.language_code == user.target_language
        ).all():
            if len(recommendations) >= limit:
                break
            if lesson.id in seen:
                continue
            recommendations.append((lesson, "Explore something new"))
            seen.add(lesson.id)

    return [{"lesson": l, "reason": reason} for l, reason in recommendations[:limit]]


def next_lesson_for_course(user, course):
    """Return the next unfinished lesson in a course, or the first one."""
    progress = _lesson_progress(user)
    for lesson in course.lessons:
        row = progress.get(lesson.id)
        if not row or row.status != "completed":
            return lesson
    return course.lessons[0] if course.lessons else None


def next_after_lesson(user, lesson):
    """Return the next unfinished lesson after ``lesson`` in its course."""
    progress = _lesson_progress(user)
    for candidate in lesson.course.lessons:
        if candidate.order_index <= lesson.order_index:
            continue
        row = progress.get(candidate.id)
        if not row or row.status != "completed":
            return candidate
    return None
