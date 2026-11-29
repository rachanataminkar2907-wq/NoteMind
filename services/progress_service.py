"""Progress tracking: lesson completion, streaks, XP and analytics."""
from datetime import datetime, timedelta

from models import db, UserLesson, ActivityLog, Lesson


def enroll(user, course):
    """Ensure a progress row exists for every lesson in a course."""
    existing = {ul.lesson_id for ul in user.lessons.all()}
    created = 0
    for lesson in course.lessons:
        if lesson.id not in existing:
            db.session.add(UserLesson(user_id=user.id, lesson_id=lesson.id))
            created += 1
    if created:
        db.session.commit()
    return created


def get_progress_map(user):
    """Return a ``{lesson_id: UserLesson}`` map for quick lookups."""
    return {ul.lesson_id: ul for ul in user.lessons.all()}


def record_completion(user, lesson_id, score):
    """Mark a lesson complete, award XP once and log the activity."""
    score = max(0, min(100, int(score)))
    lesson = db.session.get(Lesson, lesson_id)
    if lesson is None:
        return None, 0

    progress = UserLesson.query.filter_by(user_id=user.id, lesson_id=lesson_id).first()
    if progress is None:
        progress = UserLesson(user_id=user.id, lesson_id=lesson_id)
        db.session.add(progress)

    first_time = progress.status != "completed"
    progress.attempts += 1
    progress.last_viewed = datetime.utcnow()

    xp_gained = 0
    # Passing threshold: 60%. Only the first pass awards the full XP reward.
    if score >= 60:
        if first_time:
            xp_gained = lesson.xp_reward
            user.xp += xp_gained
            progress.status = "completed"
            progress.completed_at = datetime.utcnow()
        else:
            # Small consolidation bonus for repeat practice.
            xp_gained = max(2, lesson.xp_reward // 5)
            user.xp += xp_gained
        progress.score = max(progress.score, score)
        db.session.add(
            ActivityLog(
                user_id=user.id,
                kind="study",
                amount=lesson.est_minutes,
                detail=f"{lesson.module_type}:{lesson.title}",
            )
        )
        db.session.add(
            ActivityLog(user_id=user.id, kind="xp", amount=xp_gained, detail=lesson.title)
        )
    else:
        if progress.status != "completed":
            progress.status = "in_progress"

    _update_streak(user)
    user.last_active = datetime.utcnow()
    db.session.commit()
    return lesson, xp_gained


def _update_streak(user):
    """Increment the daily streak when a user studies on a new calendar day."""
    today = datetime.utcnow().date()
    last = user.last_active.date() if user.last_active else None
    if last == today:
        return
    if last == today - timedelta(days=1):
        user.streak += 1
    else:
        user.streak = 1


def user_stats(user):
    """Aggregate headline numbers for the dashboard and progress pages."""
    rows = user.lessons.all()
    completed = [r for r in rows if r.status == "completed"]
    in_progress = [r for r in rows if r.status == "in_progress"]

    # Mastery per module type, computed from completed lessons.
    module_stats = {}
    for row in completed:
        mtype = row.lesson.module_type
        bucket = module_stats.setdefault(mtype, {"completed": 0, "score_sum": 0})
        bucket["completed"] += 1
        bucket["score_sum"] += row.score

    for mtype, bucket in module_stats.items():
        bucket["avg_score"] = round(bucket["score_sum"] / bucket["completed"]) if bucket["completed"] else 0

    return {
        "enrolled": len(rows),
        "completed": len(completed),
        "in_progress": len(in_progress),
        "completion_rate": round(len(completed) / len(rows) * 100) if rows else 0,
        "module_stats": module_stats,
    }


def activity_series(user, days=14):
    """Return XP and study-minute series for the last ``days`` days."""
    today = datetime.utcnow().date()
    start = today - timedelta(days=days - 1)
    logs = (
        ActivityLog.query.filter(ActivityLog.user_id == user.id)
        .filter(ActivityLog.created_at >= datetime.combine(start, datetime.min.time()))
        .all()
    )

    buckets = {
        (start + timedelta(days=i)).isoformat(): {"xp": 0, "minutes": 0}
        for i in range(days)
    }
    for log in logs:
        key = log.created_at.date().isoformat()
        if key not in buckets:
            continue
        if log.kind == "xp":
            buckets[key]["xp"] += log.amount
        elif log.kind == "study":
            buckets[key]["minutes"] += log.amount

    labels = list(buckets.keys())
    return {
        "labels": [l[5:] for l in labels],  # MM-DD
        "xp": [buckets[l]["xp"] for l in labels],
        "minutes": [buckets[l]["minutes"] for l in labels],
    }
