"""Achievement definitions and the badges a user has earned."""
from datetime import datetime

from . import db


class Achievement(db.Model):
    """A badge that can be unlocked by reaching a metric threshold."""

    __tablename__ = "achievements"

    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(48), unique=True, nullable=False)
    title = db.Column(db.String(120), nullable=False)
    description = db.Column(db.String(255), default="")
    icon = db.Column(db.String(16), default="🏅")
    category = db.Column(db.String(32), default="general")
    metric = db.Column(db.String(32), default="xp")  # xp / lessons / streak / posts
    threshold = db.Column(db.Integer, default=0)

    def progress_for(self, user):
        """Return (current, target, percent) for this badge and a user."""
        current = _metric_value(user, self.metric)
        target = max(self.threshold, 1)
        percent = min(100, int(current / target * 100))
        return current, target, percent


class UserAchievement(db.Model):
    """Join record marking when a user unlocked an achievement."""

    __tablename__ = "user_achievements"
    __table_args__ = (
        db.UniqueConstraint("user_id", "achievement_id", name="uq_user_achievement"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    achievement_id = db.Column(
        db.Integer, db.ForeignKey("achievements.id"), nullable=False, index=True
    )
    earned_at = db.Column(db.DateTime, default=datetime.utcnow)

    achievement = db.relationship("Achievement")


def _metric_value(user, metric):
    """Resolve the live value of a tracked metric for a user."""
    if metric == "xp":
        return user.xp
    if metric == "lessons":
        return user.completed_count
    if metric == "streak":
        return user.streak
    if metric == "posts":
        return user.posts.count()
    if metric == "minutes":
        return user.total_study_minutes
    return 0
