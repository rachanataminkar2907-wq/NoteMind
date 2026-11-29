"""User account entity."""
from datetime import datetime

from werkzeug.security import generate_password_hash, check_password_hash

from . import db


class User(db.Model):
    """A registered learner."""

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(64), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)

    native_language = db.Column(db.String(8), default="en")
    target_language = db.Column(db.String(8), default="ja")
    level = db.Column(db.String(8), default="A1")

    xp = db.Column(db.Integer, default=0, nullable=False)
    streak = db.Column(db.Integer, default=0, nullable=False)

    avatar = db.Column(db.String(16), default="🦊")
    bio = db.Column(db.String(255), default="")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_active = db.Column(db.DateTime, default=datetime.utcnow)

    lessons = db.relationship(
        "UserLesson", backref="user", cascade="all, delete-orphan", lazy="dynamic"
    )
    activities = db.relationship(
        "ActivityLog", backref="user", cascade="all, delete-orphan", lazy="dynamic"
    )
    posts = db.relationship(
        "Post", backref="author", cascade="all, delete-orphan", lazy="dynamic"
    )
    achievements = db.relationship(
        "UserAchievement", backref="user", cascade="all, delete-orphan", lazy="dynamic"
    )

    # -- authentication helpers -------------------------------------------------
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    # -- gamification helpers ---------------------------------------------------
    @property
    def rank_title(self):
        """A friendly title derived from accumulated XP."""
        tiers = [
            (0, "Seedling"),
            (200, "Explorer"),
            (600, "Wayfarer"),
            (1200, "Scholar"),
            (2400, "Linguist"),
            (4000, "Polyglot"),
        ]
        title = tiers[0][1]
        for threshold, name in tiers:
            if self.xp >= threshold:
                title = name
        return title

    @property
    def completed_count(self):
        return self.lessons.filter_by(status="completed").count()

    @property
    def total_study_minutes(self):
        return sum(a.amount for a in self.activities if a.kind == "study")

    def to_public(self):
        """Serialise the profile without exposing credentials."""
        return {
            "id": self.id,
            "username": self.username,
            "avatar": self.avatar,
            "level": self.level,
            "target_language": self.target_language,
            "xp": self.xp,
            "streak": self.streak,
            "rank_title": self.rank_title,
        }
