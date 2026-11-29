"""Community feed, posts, comments and likes."""
from flask import Blueprint, abort, flash, g, redirect, render_template, request, url_for

from models import db, Post, Comment, PostLike, Course
from routes import login_required
from services import achievement_service

community_bp = Blueprint("community", __name__)


@community_bp.route("/community")
@login_required
def feed():
    lang = request.args.get("lang", "")
    query = Post.query
    if lang:
        query = query.filter_by(language_code=lang)
    posts = query.order_by(Post.created_at.desc()).all()
    available_langs = {row[0] for row in db.session.query(Course.language_code).distinct()}
    return render_template(
        "community.html",
        posts=posts,
        lang=lang,
        available_langs=available_langs,
        board=achievement_service.leaderboard(5),
    )


@community_bp.route("/community/new", methods=["POST"])
@login_required
def create():
    title = (request.form.get("title") or "").strip()
    body = (request.form.get("body") or "").strip()
    if len(title) < 3:
        flash("Give your post a title with at least 3 characters.", "error")
        return redirect(url_for("community.feed"))

    post = Post(
        user_id=g.user.id,
        title=title[:200],
        body=body,
        language_code=request.form.get("language_code") or g.user.target_language,
    )
    db.session.add(post)
    db.session.commit()
    achievement_service.check_and_award(g.user)
    flash("Your post is live in the community!", "success")
    return redirect(url_for("community.feed"))


@community_bp.route("/community/<int:post_id>")
@login_required
def detail(post_id):
    post = db.session.get(Post, post_id)
    if post is None:
        abort(404)
    return render_template("post_detail.html", post=post)


@community_bp.route("/community/<int:post_id>/comment", methods=["POST"])
@login_required
def comment(post_id):
    post = db.session.get(Post, post_id)
    if post is None:
        abort(404)
    body = (request.form.get("body") or "").strip()
    if body:
        db.session.add(Comment(post_id=post.id, user_id=g.user.id, body=body))
        db.session.commit()
    return redirect(url_for("community.detail", post_id=post.id))


@community_bp.route("/community/<int:post_id>/like", methods=["POST"])
@login_required
def like(post_id):
    post = db.session.get(Post, post_id)
    if post is None:
        abort(404)
    existing = PostLike.query.filter_by(post_id=post.id, user_id=g.user.id).first()
    if existing:
        db.session.delete(existing)
    else:
        db.session.add(PostLike(post_id=post.id, user_id=g.user.id))
    db.session.commit()
    return redirect(request.referrer or url_for("community.feed"))
