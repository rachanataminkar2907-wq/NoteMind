"""Course and lesson entities that make up the leveled curriculum."""
import json
from datetime import datetime

from . import db


class Course(db.Model):
    """A leveled course for one target language (e.g. Japanese · A1)."""

    __tablename__ = "courses"

    id = db.Column(db.Integer, primary_key=True)
    language_code = db.Column(db.String(8), nullable=False, index=True)
    level = db.Column(db.String(8), nullable=False, index=True)
    title = db.Column(db.String(160), nullable=False)
    subtitle = db.Column(db.String(255), default="")
    description = db.Column(db.Text, default="")
    emoji = db.Column(db.String(16), default="🌍")
    order_index = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    lessons = db.relationship(
        "Lesson",
        backref="course",
        cascade="all, delete-orphan",
        order_by="Lesson.order_index",
    )

    @property
    def lesson_count(self):
        return len(self.lessons)

    @property
    def total_xp(self):
        return sum(l.xp_reward for l in self.lessons)

    def module_breakdown(self):
        """Count lessons per module type for the course card."""
        counts = {}
        for lesson in self.lessons:
            counts[lesson.module_type] = counts.get(lesson.module_type, 0) + 1
        return counts


class Lesson(db.Model):
    """A single interactive learning activity inside a course.

    ``content`` stores a JSON document whose schema depends on ``module_type``:

    * vocabulary -> {"items": [{"term", "reading", "meaning", "example"}]}
    * grammar    -> {"items": [{"prompt", "options", "answer", "explanation"}]}
    * shadowing  -> {"items": [{"text", "translation", "tip"}]}
    * listening  -> {"items": [{"script", "translation", "question", "options", "answer"}]}
    """

    __tablename__ = "lessons"

    id = db.Column(db.Integer, primary_key=True)
    course_id = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False, index=True)
    title = db.Column(db.String(160), nullable=False)
    module_type = db.Column(db.String(20), nullable=False)
    summary = db.Column(db.String(255), default="")
    order_index = db.Column(db.Integer, default=0)
    xp_reward = db.Column(db.Integer, default=20)
    est_minutes = db.Column(db.Integer, default=5)
    content = db.Column(db.Text, default="{}")

    def get_content(self):
        try:
            return json.loads(self.content or "{}")
        except (ValueError, TypeError):
            return {}

    def item_count(self):
        return len(self.get_content().get("items", []))
