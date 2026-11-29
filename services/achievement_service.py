"""Achievement evaluation and leaderboard helpers."""
from models import db, User, Achievement, UserAchievement


def check_and_award(user):
    """Evaluate every achievement and grant any newly earned ones.

    Returns the list of ``Achievement`` objects unlocked during this call.
    """
    earned_ids = {ua.achievement_id for ua in user.achievements.all()}
    newly_earned = []
    for achievement in Achievement.query.all():
        if achievement.id in earned_ids:
            continue
        current, _, _ = achievement.progress_for(user)
        if current >= achievement.threshold:
            db.session.add(
                UserAchievement(user_id=user.id, achievement_id=achievement.id)
            )
            newly_earned.append(achievement)
    if newly_earned:
        db.session.commit()
    return newly_earned


def user_achievement_cards(user):
    """Return every achievement with progress and earned state for the UI."""
    earned = {ua.achievement_id: ua.earned_at for ua in user.achievements.all()}
    cards = []
    for achievement in Achievement.query.order_by(Achievement.category, Achievement.threshold):
        current, target, percent = achievement.progress_for(user)
        cards.append(
            {
                "achievement": achievement,
                "earned": achievement.id in earned,
                "earned_at": earned.get(achievement.id),
                "current": current,
                "target": target,
                "percent": percent,
            }
        )
    return cards


def leaderboard(limit=10):
    """Top learners ranked by XP."""
    return (
        User.query.order_by(User.xp.desc(), User.streak.desc())
        .limit(limit)
        .all()
    )


def user_rank(user):
    """Return the 1-based global XP rank of a user."""
    higher = User.query.filter(User.xp > user.xp).count()
    return higher + 1
