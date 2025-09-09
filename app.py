from flask import Flask
from flask_security import Security, SQLAlchemyUserDatastore
from backend.config import Config
from backend.database import db, User, Role
import backend.initiate_db as initdb
from flask_cors import CORS
from flask_mail import Mail
from flask_caching import Cache
from backend.celeryApp import celery_init_app



mail = Mail()

def create_app():
    app = Flask(__name__, template_folder='frontend', static_folder='frontend', static_url_path='/static')
    app.debug = True
    app.config.from_object(Config)
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///myapp.sqlite3"
    cache = Cache(app)
    # Initialize extensions
    db.init_app(app)
    mail.init_app(app)
    
    # Setup Flask-Security
    user_datastore = SQLAlchemyUserDatastore(db, User, Role)
    app.cache = cache
    app.security = Security(app, user_datastore, register_blueprint=False)
    
    # Enable CORS
    CORS(app, supports_credentials=True)
    
    # Import routes and APIs
    app.app_context().push()
    # Create database tables
    with app.app_context():
        db.create_all()
        initdb.initialize_db()
    
    return app

myapp = create_app()
celery_app = celery_init_app(myapp)
from backend.routes import *
from backend.api import *
import backend.scheduler

if __name__ == '__main__':
    print(myapp.url_map)
    myapp.run()