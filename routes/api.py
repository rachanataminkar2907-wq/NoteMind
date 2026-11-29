"""JSON API endpoints used by the interactive front-end."""
from flask import Blueprint, g, jsonify, request

from models import db
from routes import api_login_required
from services import achievement_service, progress_service, recommendation_service

api_bp = Blueprint("api", __name__)


@api_bp.route("/api/lessons/<int:lesson_id>/complete", methods=["POST"])
@api_login_required
def complete_lesson(lesson_id):
    data = request.get_json(silent=True) or {}
    score = data.get("score", 0)

    lesson, xp_gained = progress_service.record_completion(g.user, lesson_id, score)
    if lesson is None:
        return jsonify({"error": "lesson not found"}), 404

    new_badges = achievement_service.check_and_award(g.user)
    nxt = recommendation_service.next_after_lesson(g.user, lesson)

    return jsonify(
        {
            "passed": int(score) >= 60,
            "score": int(score),
            "xp_gained": xp_gained,
            "total_xp": g.user.xp,
            "streak": g.user.streak,
            "rank_title": g.user.rank_title,
            "new_badges": [
                {"title": b.title, "icon": b.icon, "description": b.description}
                for b in new_badges
            ],
            "next_lesson": (
                {"id": nxt.id, "title": nxt.title, "url": f"/lesson/{nxt.id}"} if nxt else None
            ),
            "course_url": f"/courses/{lesson.course_id}",
        }
    )


@api_bp.route("/api/stats")
@api_login_required
def stats():
    return jsonify(
        {
            "stats": progress_service.user_stats(g.user),
            "series": progress_service.activity_series(g.user, 21),
            "xp": g.user.xp,
            "streak": g.user.streak,
        }
    )
