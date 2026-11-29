"""Interactive lesson player."""
from flask import Blueprint, abort, g, render_template

from models import db, Lesson, UserLesson
from routes import login_required
from services import progress_service

learn_bp = Blueprint("learn", __name__)


@learn_bp.route("/lesson/<int:lesson_id>")
@login_required
def lesson(lesson_id):
    lesson = db.session.get(Lesson, lesson_id)
    if lesson is None:
        abort(404)

    course = lesson.course
    progress_service.enroll(g.user, course)
    row = UserLesson.query.filter_by(user_id=g.user.id, lesson_id=lesson.id).first()

    return render_template(
        "lesson.html",
        lesson=lesson,
        course=course,
        content=lesson.get_content(),
        progress=row,
    )
