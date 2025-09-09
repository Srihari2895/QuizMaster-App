from celery import shared_task
from datetime import datetime, timedelta
from flask import current_app as app, url_for
from backend.mail_utils import send_email_report, send_reminder_email
from backend.database import *
from sqlalchemy import extract
import csv
from io import StringIO

@shared_task(bind = True, ignore_result = False) 
def send_daily_reminders(self):
    with app.app_context():
        now = datetime.now()
        users = User.query.all()
        quizzes = Quiz.query.filter(Quiz.dateOfQuiz >= now.date()).all()
        for user in users:
            if not user.active:
                continue
            last_score = Score.query.filter_by(userId=user.id).order_by(Score.timeStampOfAttempt.desc()).first()
            recent_quiz = max((q.dateOfQuiz for q in quizzes), default=None)
            if not last_score or (recent_quiz and last_score.timeStampOfAttempt.date() < recent_quiz):
                send_reminder_email(user.email, user.fullname or "User")

@shared_task(bind = True, ignore_result = False) 
def send_monthly_reports(self):
    with app.app_context():
        now = datetime.now()
        month = now.month - 1 or 12
        year = now.year if now.month > 1 else now.year - 1
        for user in User.query.all():
            scores = Score.query.filter(
                Score.user_id == user.id,
                extract('month', Score.timeStampOfAttempt) == month,
                extract('year', Score.timeStampOfAttempt) == year
            ).all()
            if scores:
                send_email_report(user.email, scores, user.fullname or "User")

@shared_task(bind = True, ignore_result = False)
def export_user_quiz_history(self, user_id):
    with app.app_context():
        user = User.query.get(user_id)
        scores = Score.query.filter_by(userId=user_id).all()
        output = StringIO()
        writer = csv.writer(output)
        writer.writerow(["Quiz ID", "Chapter ID", "Date of Quiz", "Score", "Remarks"])
        for s in scores:
            quiz = Quiz.query.get(s.quizId)
            chapter = Chapter.query.get(quiz.chapterId) if quiz else None
            writer.writerow([quiz.id if quiz else "",
                            chapter.id if chapter else "",
                            quiz.dateOfQuiz.strftime("%Y-%m-%d") if quiz else "",
                            s.totalScored,
                            quiz.remarks if quiz else ""])
        csv_data = output.getvalue()
        file_path = f"/mnt/c/data/user_{user_id}_quiz_export.csv"
        with open(file_path, "w") as f:
            f.write(csv_data)
        return file_path