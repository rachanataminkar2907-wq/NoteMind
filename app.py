"""Flask application factory for LinguaFlow."""
from flask import Flask, g, redirect, request, url_for

from config import Config
from models import db
from constants import (
    LANGUAGES,
    LEVELS,
    MODULE_TYPES,
    level as level_meta,
    language as language_meta,
    module_type as module_meta,
)


def create_app(config_object=Config):
    app = Flask(__name__)
    app.config.from_object(config_object)
    db.init_app(app)

    _register_blueprints(app)

    from services import auth_service

    @app.before_request
    def load_logged_in_user():
        g.user = auth_service.current_user()

    @app.context_processor
    def inject_globals():
        return {
            "current_user": g.get("user"),
            "LANGUAGES": LANGUAGES,
            "LEVELS": LEVELS,
            "MODULE_TYPES": MODULE_TYPES,
            "language": language_meta,
            "level": level_meta,
            "module_type": module_meta,
        }

    with app.app_context():
        db.create_all()
        from data.seed import seed_all

        seed_all()

    return app


def _register_blueprints(app):
    from routes.auth import auth_bp
    from routes.main import main_bp
    from routes.courses import courses_bp
    from routes.learn import learn_bp
    from routes.progress import progress_bp
    from routes.path import path_bp
    from routes.community import community_bp
    from routes.achievements import achievements_bp
    from routes.api import api_bp

    for blueprint in (
        main_bp,
        auth_bp,
        courses_bp,
        learn_bp,
        progress_bp,
        path_bp,
        community_bp,
        achievements_bp,
        api_bp,
    ):
        app.register_blueprint(blueprint)


app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
