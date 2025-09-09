from .database import db, User, Role
from flask_security.utils import hash_password
from flask import current_app as app
from datetime import datetime
from uuid import uuid4

def create_roles():
    app.security.datastore.find_or_create_role(name='admin', description='Administrator Role')
    app.security.datastore.find_or_create_role(name='student', description='Student Role')
    db.session.commit()

def create_users():
    admin_user = User.query.filter_by(email='admin@example.com').first()
    student_user = User.query.filter_by(email='student@example.com').first()

    if not admin_user:
        admin_user = User(
            email='admin@example.com',
            password=hash_password('admin123'),
            fullname='adminAdmin',
            qualification='Administrator',
            dob=datetime.strptime('1/1/2000', '%d/%m/%Y').date(),
            active=True,
            fs_uniquifier=str(uuid4())
        )
        admin_role = Role.query.filter_by(name='admin').first()
        if admin_role:
            admin_user.roles.append(admin_role)
        db.session.add(admin_user)

    if not student_user:
        student_user = User(
            email='student@example.com',
            password=hash_password('student123'),
            fullname='user1',
            qualification='cse',
            dob=datetime.strptime('2/9/2004', '%d/%m/%Y').date(),
            active=True,
            fs_uniquifier=str(uuid4())
        )
        student_role = Role.query.filter_by(name='student').first()
        if student_role:
            student_user.roles.append(student_role)
        db.session.add(student_user)

    db.session.commit()

def initialize_db():
    with app.app_context(): 
        db.create_all()
        create_roles()
        create_users()
