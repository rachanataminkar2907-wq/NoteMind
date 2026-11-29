"""Progress tracking and analytics page."""
from flask import Blueprint, g, render_template

from routes import login_required
from services import progress_service

progress_bp = Blueprint("progress", __name__)


@progress_bp.route("/progress")
@login_required
def page():
    user = g.user
    stats = progress_service.user_stats(user)
    series = progress_service.activity_series(user, 21)

    rows = sorted(
        user.lessons.all(),
        key=lambda r: (r.lesson.course.level, r.lesson.course.language_code, r.lesson.order_index),
    )
    courses = {}
    for row in rows:
        courses.setdefault(row.lesson.course, []).append(row)

    return render_template(
        "progress.html",
        stats=stats,
        series=series,
        courses=courses,
        total_study=user.total_study_minutes,
        rank_title=user.rank_title,
    )
