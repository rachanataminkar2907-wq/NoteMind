"""Course catalog and course detail routes."""
from flask import Blueprint, abort, g, render_template, request

from models import db, Course
from routes import login_required
from services import progress_service, recommendation_service

courses_bp = Blueprint("courses", __name__)


@courses_bp.route("/courses")
@login_required
def catalog():
    user = g.user
    lang = request.args.get("lang", user.target_language)
    level_filter = request.args.get("level", "")

    query = Course.query.filter_by(language_code=lang)
    if level_filter:
        query = query.filter_by(level=level_filter)
    courses = query.order_by(Course.order_index).all()

    pmap = progress_service.get_progress_map(user)
    course_progress = {}
    for course in courses:
        total = len(course.lessons)
        done = sum(
            1 for lesson in course.lessons if pmap.get(lesson.id) and pmap[lesson.id].is_completed
        )
        course_progress[course.id] = round(done / total * 100) if total else 0

    available = {row[0] for row in db.session.query(Course.language_code).distinct()}
    return render_template(
        "courses.html",
        courses=courses,
        selected_lang=lang,
        level_filter=level_filter,
        available=available,
        course_progress=course_progress,
    )


@courses_bp.route("/courses/<int:course_id>")
@login_required
def detail(course_id):
    course = db.session.get(Course, course_id)
    if course is None:
        abort(404)

    progress_service.enroll(g.user, course)
    pmap = progress_service.get_progress_map(g.user)
    next_lesson = recommendation_service.next_lesson_for_course(g.user, course)

    completed = sum(1 for l in course.lessons if pmap.get(l.id) and pmap[l.id].is_completed)
    percent = round(completed / len(course.lessons) * 100) if course.lessons else 0

    return render_template(
        "course_detail.html",
        course=course,
        pmap=pmap,
        next_lesson=next_lesson,
        completed=completed,
        percent=percent,
    )
