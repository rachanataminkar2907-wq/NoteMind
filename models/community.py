"""Community entities: discussion posts, replies and likes."""
from datetime import datetime

from . import db


class Post(db.Model):
    """A discussion thread started by a learner."""

    __tablename__ = "posts"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    title = db.Column(db.String(200), nullable=False)
    body = db.Column(db.Text, default="")
    language_code = db.Column(db.String(8), default="")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)

    comments = db.relationship(
        "Comment", backref="post", cascade="all, delete-orphan", order_by="Comment.created_at"
    )
    likes = db.relationship("PostLike", backref="post", cascade="all, delete-orphan")

    @property
    def like_count(self):
        return len(self.likes)

    @property
    def comment_count(self):
        return len(self.comments)

    def liked_by(self, user):
        if not user:
            return False
        return any(like.user_id == user.id for like in self.likes)


class Comment(db.Model):
    """A reply on a post."""

    __tablename__ = "comments"

    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey("posts.id"), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    body = db.Column(db.Text, default="")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    author = db.relationship("User")


class PostLike(db.Model):
    """A like from a user on a post (unique per user/post pair)."""

    __tablename__ = "post_likes"
    __table_args__ = (db.UniqueConstraint("post_id", "user_id", name="uq_post_like"),)

    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey("posts.id"), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
