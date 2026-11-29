"""Authentication and session helpers."""
from flask import session

from models import db, User


class AuthError(Exception):
    """Raised when registration or login fails validation."""


def register_user(username, email, password, native_language="en", target_language="ja"):
    """Create a new user, validating uniqueness and password strength."""
    username = (username or "").strip()
    email = (email or "").strip().lower()

    if len(username) < 3:
        raise AuthError("Username must be at least 3 characters.")
    if "@" not in email or "." not in email:
        raise AuthError("Please enter a valid email address.")
    if len(password or "") < 6:
        raise AuthError("Password must be at least 6 characters.")
    if User.query.filter_by(username=username).first():
        raise AuthError("That username is already taken.")
    if User.query.filter_by(email=email).first():
        raise AuthError("That email is already registered.")

    user = User(
        username=username,
        email=email,
        native_language=native_language,
        target_language=target_language,
    )
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    return user


def authenticate(identifier, password):
    """Return the matching user, or ``None`` if the credentials are invalid."""
    identifier = (identifier or "").strip().lower()
    user = User.query.filter(
        (db.func.lower(User.username) == identifier) | (db.func.lower(User.email) == identifier)
    ).first()
    if user and user.check_password(password):
        return user
    return None


def login(user):
    session.clear()
    session["user_id"] = user.id


def logout():
    session.clear()


def current_user():
    """Return the logged-in ``User`` or ``None`` using the session cookie."""
    uid = session.get("user_id")
    if not uid:
        return None
    return db.session.get(User, uid)
