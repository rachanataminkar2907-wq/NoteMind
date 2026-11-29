"""Shared route helpers and blueprints."""
from functools import wraps

from flask import g, jsonify, redirect, request, url_for


def login_required(view):
    """Redirect anonymous visitors to the login page (HTML routes)."""

    @wraps(view)
    def wrapped(*args, **kwargs):
        if g.get("user") is None:
            return redirect(url_for("auth.login", next=request.path))
        return view(*args, **kwargs)

    return wrapped


def api_login_required(view):
    """Return 401 for anonymous callers (JSON routes)."""

    @wraps(view)
    def wrapped(*args, **kwargs):
        if g.get("user") is None:
            return jsonify({"error": "authentication required"}), 401
        return view(*args, **kwargs)

    return wrapped
