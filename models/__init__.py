"""Database instance and model registry.

Entity classes live in individual modules and are imported here so that a single
``db`` object owns every table.
"""
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# Import models after ``db`` exists so their declarative classes register.
from .user import User  # noqa: E402,F401
from .course import Course, Lesson  # noqa: E402,F401
from .progress import UserLesson, ActivityLog  # noqa: E402,F401
from .achievement import Achievement, UserAchievement  # noqa: E402,F401
from .community import Post, Comment, PostLike  # noqa: E402,F401

__all__ = [
    "db",
    "User",
    "Course",
    "Lesson",
    "UserLesson",
    "ActivityLog",
    "Achievement",
    "UserAchievement",
    "Post",
    "Comment",
    "PostLike",
]
