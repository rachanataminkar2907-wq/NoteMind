"""Achievements and leaderboard page."""
from flask import Blueprint, g, render_template

from routes import login_required
from services import achievement_service

achievements_bp = Blueprint("achievements", __name__)


@achievements_bp.route("/achievements")
@login_required
def page():
    cards = achievement_service.user_achievement_cards(g.user)
    earned = [c for c in cards if c["earned"]]
    locked = [c for c in cards if not c["earned"]]
    return render_template(
        "achievements.html",
        earned=earned,
        locked=locked,
        total=len(cards),
        board=achievement_service.leaderboard(10),
        rank=achievement_service.user_rank(g.user),
    )
