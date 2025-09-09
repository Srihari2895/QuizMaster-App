from flask import Flask, request, jsonify, current_app as app
from flask_security import auth_required
from flask.views import MethodView
from flask_restful import Resource, Api
from .database import *
from sqlalchemy.exc import SQLAlchemyError

api = Api(app)

class UserList(Resource):
    @auth_required('token')
    def get(self):
        users = User.query.all()
        user_list = [{
            "id": user.id,
            "name": user.fullname,
            "email": user.email,
            "dob": user.dob.strftime('%Y-%m-%d'),
            "qualification": user.qualification,
            "active": user.active,
            "score" : sum([score.totalScored for score in user.scores])
        } for user in users if user.fullname != "adminAdmin"]
        return jsonify({"users" : user_list})

class SubAPI(MethodView):
    @auth_required('token')
    def get(self):
        subjects = Subject.query.all()
        sub_list = [{
            'id': s.id, 
            'name': s.name, 
            'description': s.description,
            'chaps': [{
                'id': chap.id,
                'name': chap.name,
                'description': chap.description,
            } for chap in s.chapters],
        } for s in subjects]
        return jsonify({ "subjects": sub_list})
    
    @auth_required('token')
    def post(self):
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')
        if not name:
            return jsonify({'error': 'Subject name is required'}), 400
        if Subject.query.filter_by(name=name).first():
            return jsonify({'error': 'Subject already exists'}), 409
        subject = Subject(name=name, description=description)
        db.session.add(subject)
        db.session.commit()
        return jsonify({'message': 'Subject created', 'id': subject.id}), 201

    @auth_required('token')
    def put(self):
        data = request.get_json()
        subject_id = data.get('id')
        subject = Subject.query.get(subject_id)
        if not subject:
            return jsonify({'error': 'Subject not found'}), 404
        subject.name = data.get('name', subject.name)
        subject.description = data.get('description', subject.description)
        db.session.commit()
        return jsonify({'message': 'Subject updated'})

    @auth_required('token')
    def delete(self):
        subject_id = request.get_json().get('id')
        subject = Subject.query.get(subject_id)
        if not subject:
            return jsonify({'error': 'Subject not found'}), 404
        db.session.delete(subject)
        db.session.commit()
        return jsonify({'message': 'Subject deleted'})

class ChapAPI(MethodView):
    @auth_required('token')
    def get(self):
        sid = request.args.get("sid")
        chapters = Chapter.query.all()
        chapList = [{
                'id': chap.id,
                'name': chap.name,
                'description': chap.description,
                'subjectId': chap.subjectId,
                'subjectName': chap.subject.name if chap.subject else None
            } for chap in chapters if chap.subjectId == sid]
        return jsonify({"chapters": chapList})
    
    @auth_required('token')
    def post(self):
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')
        subject_id = data.get('subjectId')
        if not name or not subject_id:
            return {'message': 'Missing required fields'}, 400
        chapter = Chapter(name=name, description=description, subjectId=subject_id)
        db.session.add(chapter)
        db.session.commit()
        return {'message': 'Chapter added successfully'}, 201

    @auth_required('token')
    def put(self):
        data = request.get_json()
        chapter_id = data.get('id')
        chapter = Chapter.query.get(chapter_id)
        if not chapter:
            return {'message': 'Chapter not found'}, 404
        chapter.name = data.get('name', chapter.name)
        chapter.description = data.get('description', chapter.description)
        chapter.subjectId = data.get('subjectId', chapter.subjectId)
        db.session.commit()
        return {'message': 'Chapter updated successfully'}, 200

    @auth_required('token')
    def delete(self):
        data = request.get_json()
        chapter_id = data.get('id')
        chapter = Chapter.query.get(chapter_id)
        if not chapter:
            return {'message': 'Chapter not found'}, 404
        db.session.delete(chapter)
        db.session.commit()
        return {'message': 'Chapter deleted successfully'}, 200
    
class QuizAPI(MethodView):
    @auth_required('token')
    def get(self):
        quizzes = Quiz.query.all()
        quiz_list = [{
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
            } for q in quizzes]
        return jsonify({'quizzes': quiz_list,})

    @auth_required('token')
    def post(self):
        data = request.get_json()
        chapter_id = data.get('chapterId')
        date_of_quiz = data.get('dateOfQuiz')
        time_duration = data.get('timeDuration')
        remarks = data.get('remarks')
        if not (chapter_id and date_of_quiz and time_duration):
            return {'message': 'Missing required fields'}, 400
        quiz = Quiz(
            chapterId=chapter_id,
            dateOfQuiz=datetime.strptime(date_of_quiz, '%Y-%m-%d').date(),
            timeDuration=time_duration,
            remarks=remarks
        )
        db.session.add(quiz)
        db.session.commit()
        return {'message': 'Quiz created'}, 201

    @auth_required('token')
    def put(self):
        data = request.get_json()
        quiz = Quiz.query.get(data.get('id'))
        if not quiz:
            return {'message': 'Quiz not found'}, 404
        quiz.chapterId = data.get('chapterId', quiz.chapterId)
        quiz.dateOfQuiz = data.get('dateOfQuiz', quiz.dateOfQuiz)
        quiz.timeDuration = data.get('timeDuration', quiz.timeDuration)
        quiz.remarks = data.get('remarks', quiz.remarks)
        db.session.commit()
        return {'message': 'Quiz updated'}, 200

    @auth_required('token')
    def delete(self):
        data = request.get_json()
        quiz = Quiz.query.get(data.get('id'))
        if not quiz:
            return {'message': 'Quiz not found'}, 404
        db.session.delete(quiz)
        db.session.commit()
        return {'message': 'Quiz deleted'}, 200

class QuestionAPI(MethodView):
    @auth_required('token')
    def get(self):
        questions = Question.query.all()
        return jsonify([
            {
                'id': q.id,
                'quizId': q.quizId,
                'questionStatement': q.questionStatement,
                'option1': q.option1,
                'option2': q.option2,
                'correct': q.correct,
                'quizRemarks': q.quiz.remarks if q.quiz else None
            } for q in questions])

    @auth_required('token')
    def post(self):
        data = request.get_json()
        quiz_id = data.get('quizId')
        statement = data.get('questionStatement')
        opt1 = data.get('option1')
        opt2 = data.get('option2')
        correct = data.get('correct')
        if not all([quiz_id, statement, opt1, opt2]):
            return {'message': 'Missing required fields'}, 400
        question = Question(
            quizId=quiz_id,
            questionStatement=statement,
            option1=opt1,
            option2=opt2,
            correct=correct
        )
        db.session.add(question)
        db.session.commit()
        return {'message': 'Question added'}, 201

    @auth_required('token')
    def put(self):
        data = request.get_json()
        question = Question.query.get(data.get('id'))
        if not question:
            return {'message': 'Question not found'}, 404
        question.quizId = data.get('quizId', question.quizId)
        question.questionStatement = data.get('questionStatement', question.questionStatement)
        question.option1 = data.get('option1', question.option1)
        question.option2 = data.get('option2', question.option2)
        question.correct = data.get('correct', question.correct)
        db.session.commit()
        return {'message': 'Question updated'}, 200

    @auth_required('token')
    def delete(self):
        data = request.get_json()
        question = Question.query.get(data.get('id'))
        if not question:
            return {'message': 'Question not found'}, 404
        db.session.delete(question)
        db.session.commit()
        return {'message': 'Question deleted'}, 200

class ScoreList(Resource):
    @auth_required('token')
    def get(self):
        scores = Score.query.all()
        return jsonify([{
            'id': s.id,
            'quizId': s.quizId,
            'userId': s.userId,
            'timeStampOfAttempt': s.timeStampOfAttempt.isoformat(),
            'totalScored': s.totalScored
        } for s in scores])

api.add_resource(UserList, '/api/users')
api.add_resource(ScoreList, '/api/scores')

subView = SubAPI.as_view('sub_api')
chapView = ChapAPI.as_view('chap_api')
quizView = QuizAPI.as_view('quiz_api')
quesView = QuestionAPI.as_view('question_api')

app.add_url_rule('/api/subjects', view_func=subView, methods=['GET', 'POST', 'PUT', 'DELETE'])
app.add_url_rule('/api/chapters', view_func=chapView, methods=['GET', 'POST', 'PUT', 'DELETE'])
app.add_url_rule('/api/quizzes', view_func=quizView, methods=['GET', 'POST', 'PUT', 'DELETE'])
app.add_url_rule('/api/questions', view_func=quesView, methods=['GET', 'POST', 'PUT', 'DELETE'])
