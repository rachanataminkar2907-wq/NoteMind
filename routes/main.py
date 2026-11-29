"""Landing page, dashboard and profile routes."""
from flask import Blueprint, flash, g, redirect, render_template, request, url_for

from models import db
from routes import login_required
from services import achievement_service, progress_service, recommendation_service

main_bp = Blueprint("main", __name__)


@main_bp.route("/")
def index():
    if g.get("user"):
        return redirect(url_for("main.dashboard"))
    return render_template("landing.html")


@main_bp.route("/dashboard")
@login_required
def dashboard():
    user = g.user
    stats = progress_service.user_stats(user)
    series = progress_service.activity_series(user, 14)
    recs = recommendation_service.recommend_lessons(user, 4)
    earned = [c for c in achievement_service.user_achievement_cards(user) if c["earned"]]
    return render_template(
        "dashboard.html",
        stats=stats,
        series=series,
        recs=recs,
        badges=earned[-4:],
        rank=achievement_service.user_rank(user),
    )


@main_bp.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    user = g.user
    if request.method == "POST":
        user.native_language = request.form.get("native_language", user.native_language)
        user.target_language = request.form.get("target_language", user.target_language)
        user.level = request.form.get("level", user.level)
        user.avatar = request.form.get("avatar", user.avatar) or user.avatar
        user.bio = (request.form.get("bio", user.bio) or "")[:255]
        db.session.commit()
        flash("Profile updated.", "success")
        return redirect(url_for("main.profile"))

    cards = achievement_service.user_achievement_cards(user)
    return render_template(
        "profile.html",
        cards=cards,
        earned=[c for c in cards if c["earned"]],
        rank=achievement_service.user_rank(user),
        stats=progress_service.user_stats(user),
    )
