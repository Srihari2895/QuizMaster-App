from flask import Flask, render_template, request, send_from_directory, current_app as app, jsonify
from flask_security import auth_required, roles_required, current_user
from flask_security.utils import verify_password, hash_password
from .database import *
from datetime import datetime
from uuid import uuid4
from .tasks import export_user_quiz_history

@app.route('/')
def index():
    return render_template('index.html', msg = "path not found")

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    fullname = data.get('fullname')
    qualification = data.get('qualification')
    dob = data.get('dob')
    email = data.get('email')
    password = data.get('password')
    try:
        register_user = User(
                email=email,
                password=hash_password(password),
                fullname=fullname,
                qualification=qualification,
                dob=datetime.strptime(dob, '%Y-%m-%d').date(),
                active=True,
                fs_uniquifier=str(uuid4())
            )
        student_role = Role.query.filter_by(name='student').first()
        if student_role:
            register_user.roles.append(student_role)
        db.session.add(register_user)
        db.session.commit()
        return jsonify({"msg": "User create successfully"}), 200
    except:
        return jsonify({"msg": "Cannot create a user"}), 400

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    user = User.query.filter_by(email = email).first()
    if not user:
        return jsonify({"message": "No such user"}), 400
    elif not user.active:
        return jsonify({"message": "Account disabled"}), 400
    elif not verify_password(password, user.password):
        return jsonify({"message": "Invalid credentials"}), 400
    token = user.get_auth_token()
    return jsonify({"msg": "User verified", "token": token}), 200

@app.route('/dashboard', methods=["GET"])
@auth_required('token')
def dashboard():
    scores = current_user.scores
    results = []
    for score in scores:
        results.append({
            "id": score.id,
            "quiz_id": score.quizId,
            "subject_id": score.quiz.chapter.subject.id,
            "subject_name": score.quiz.chapter.subject.name,
            "timestamp": score.timeStampOfAttempt,
            "score": score.totalScored
        })
    return jsonify({
        "id": current_user.id,
        "name" : current_user.fullname,
        "qualification" : current_user.qualification,
        "dob" : current_user.dob,
        "email" : current_user.email,
        "result" : results
    })

@app.route('/adminLogin', methods=['POST'])
def admin_home():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    user = User.query.filter_by(email = email).first()
    if not user:
        return jsonify({"message": "No such admin"}), 400
    elif user.roles[0] != Role.query.filter_by(id=1).first():
        return jsonify({"message": "You are not an admin"}), 400
    elif not verify_password(password, user.password):
        return jsonify({"message": "Invalid credentials"}), 400
    token = user.get_auth_token()
    return jsonify({"msg": "Admin verified", "token": token}), 200

@app.route('/adminDashboard', methods=["GET"])
@auth_required('token')
def admin_dashboard():
    users = User.query.all()
    user_list = [{
        "id": user.id,
        "name": user.fullname,
        "email": user.email,
        "dob": user.dob.strftime('%Y-%m-%d'),
        "qualification": user.qualification,
        "active": user.active,
        "score" : sum([score.totalScored for score in user.scores])/len([score.totalScored for score in user.scores]) if len([score.totalScored for score in user.scores]) else 0,
    } for user in users if user.fullname != "adminAdmin"]
    subjects = Subject.query.all()
    subject_list = [{
        "id": sub.id,
        "name": sub.name,
        "desc": sub.description
    } for sub in subjects]
    chapters = Chapter.query.all()
    chap_list = [{
        "id": chap.id,
        "name": chap.name,
        "desc": chap.description,
        "subId": chap.subjectId
    } for chap in chapters]
    return jsonify({"users": user_list, "subs": subject_list, "chaps":chap_list})

@app.route('/toggleUser', methods=["POST"])
@auth_required('token')
def toggleUser():
    data = request.get_json()
    email = data["email"]
    user = User.query.filter_by(email=email).first()
    user.active = not user.active
    db.session.commit()
    return jsonify({"msg" : "status changed"})

@app.route('/currentChapters', methods=["POST"])
@auth_required('token')
def fillChaps():
    data = request.get_json()
    sid = data["subId"]
    chaps = Chapter.query.filter_by(subjectId=sid).all()
    chap_list = [{
        "id": chap.id,
        "name": chap.name,
        "desc": chap.description,
        "subId": chap.subjectId
    } for chap in chaps]
    return jsonify({"chaps" : chap_list})

@app.route('/getQuiz', methods=["POST"])
@auth_required('token')
def getQuiz():
    data = request.get_json()
    id = data.get("id")
    q = Quiz.query.filter_by(id=id).first()
    return jsonify({ "quizzes" : [{
        'id': q.id,
        'chapterId': q.chapterId,
        'chapterName': q.chapter.name if q.chapter else None,
        'date': q.dateOfQuiz.strftime('%Y-%m-%d'),
        'duration': q.timeDuration,
        'questions': [{
            'id': qs.id,
            'stmt': qs.questionStatement,
            'opt1': qs.option1,
            'opt2': qs.option2,
            'correct': qs.correct,
        } for qs in q.questions],
        'remarks': q.remarks
    }]})

@app.route('/storeScore', methods=["POST"])
@auth_required('token')
def storeScore():
    data = request.get_json()
    uid = data.get("uid")
    qid = data.get("qid")
    sc = data.get("score")
    s = Score(
            quizId=qid,
            userId=uid,
            timeStampOfAttempt=datetime.now(),
            totalScored=sc
        )
    db.session.add(s)
    db.session.commit()
    return jsonify({ "msg": "done" }),200

@app.route("/export-csv", methods=["POST"])
@auth_required('token')
def export_csv():
    print(current_user, current_user.id)
    export_user_quiz_history.delay(current_user.id)
    return jsonify({"status": "Export started. You'll receive an email when it's ready."})

@app.route('/<path:path>')  # catch-all fallback
def serve_vue_routes(path=''):
    return render_template('index.html', msg = "path not found")