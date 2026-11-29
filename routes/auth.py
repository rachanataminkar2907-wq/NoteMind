"""Authentication routes: register, login and logout."""
from flask import Blueprint, flash, g, redirect, render_template, request, url_for

from models import db
from services import auth_service
from services.auth_service import AuthError

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["GET", "POST"])
def register():
    if g.get("user"):
        return redirect(url_for("main.dashboard"))

    if request.method == "POST":
        try:
            user = auth_service.register_user(
                request.form.get("username"),
                request.form.get("email"),
                request.form.get("password"),
                request.form.get("native_language", "en"),
                request.form.get("target_language", "ja"),
            )
            user.level = request.form.get("level", "A1")
            user.avatar = request.form.get("avatar", "*") or "*"
            db.session.commit()
            auth_service.login(user)
            flash(f"Welcome aboard, {user.username}! Your journey begins now.", "success")
            return redirect(url_for("main.dashboard"))
        except AuthError as exc:
            flash(str(exc), "error")

    return render_template("auth/register.html")


@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    if g.get("user"):
        return redirect(url_for("main.dashboard"))

    if request.method == "POST":
        user = auth_service.authenticate(
            request.form.get("identifier"), request.form.get("password")
        )
        if user:
            auth_service.login(user)
            return redirect(request.args.get("next") or url_for("main.dashboard"))
        flash("Invalid credentials. Please try again.", "error")

    return render_template("auth/login.html")


@auth_bp.route("/logout")
def logout():
    auth_service.logout()
    return redirect(url_for("main.index"))
