"""Progress tracking entities."""
from datetime import datetime

from . import db


class UserLesson(db.Model):
    """Per-user status and score for a single lesson."""

    __tablename__ = "user_lessons"
    __table_args__ = (db.UniqueConstraint("user_id", "lesson_id", name="uq_user_lesson"),)

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    lesson_id = db.Column(db.Integer, db.ForeignKey("lessons.id"), nullable=False, index=True)

    status = db.Column(db.String(20), default="not_started")  # not_started / in_progress / completed
    score = db.Column(db.Integer, default=0)  # 0-100
    attempts = db.Column(db.Integer, default=0)
    last_viewed = db.Column(db.DateTime, default=datetime.utcnow)
    completed_at = db.Column(db.DateTime)

    lesson = db.relationship("Lesson")

    @property
    def is_completed(self):
        return self.status == "completed"


class ActivityLog(db.Model):
    """A time-stamped event used for streaks, charts and analytics."""

    __tablename__ = "activity_logs"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    kind = db.Column(db.String(32), default="study")  # study / lesson / xp / community
    amount = db.Column(db.Integer, default=0)  # minutes for study, xp amount, etc.
    detail = db.Column(db.String(255), default="")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
