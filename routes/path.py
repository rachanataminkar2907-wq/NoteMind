"""Personalised learning-path page."""
from flask import Blueprint, g, render_template

from routes import login_required
from services import recommendation_service

path_bp = Blueprint("path", __name__)


@path_bp.route("/path")
@login_required
def page():
    recs = recommendation_service.recommend_lessons(g.user, 8)
    return render_template("path.html", recs=recs)
