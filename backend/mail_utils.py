import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import current_app

def send_email(to_email, subject, html_content):
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = current_app.config['MAIL_DEFAULT_SENDER']
    msg["To"] = to_email
    part = MIMEText(html_content, "html")
    msg.attach(part)
    with smtplib.SMTP(current_app.config['MAIL_SERVER'], current_app.config['MAIL_PORT']) as server:
        server.sendmail(current_app.config['MAIL_DEFAULT_SENDER'], to_email, msg.as_string())

def send_reminder_email(to_email, user_name):
    html = f"<h3>Hi {user_name},</h3><p>You have new or pending quizzes. Login to take them!</p>"
    send_email(to_email, "Reminder: New/Pending Quizzes", html)

def send_email_report(to_email, scores, user_name):
    rows = ""
    for score in scores:
        rows += f"<tr><td>{score.quiz_id}</td><td>{score.totalScored}</td><td>{score.timeStampOfAttempt.strftime('%Y-%m-%d')}</td></tr>"
    html = f"""
    <h2>Monthly Report for {user_name}</h2>
    <table border="1" cellpadding="5" cellspacing="0">
        <tr><th>Quiz ID</th><th>Score</th><th>Date</th></tr>
        {rows}
    </table>
    """
    send_email(to_email, "Monthly Quiz Report", html)