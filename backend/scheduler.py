# backend/scheduler.py
'''from celery.schedules import crontab
from backend.celeryApp import celery
from backend.tasks import send_daily_reminders

celery.conf.beat_schedule = {
    'send-daily-reminder': {
        'task': 'backend.tasks.send_daily_reminders',
        'schedule': crontab(hour=18, minute=0),  # 6 PM every day
    },
    'monthly-report': {
        'task': 'backend.tasks.send_monthly_report',
        'schedule': crontab(day_of_month=1, hour=9, minute=0),
    },
}
'''
from flask import current_app as app
from celery.schedules import crontab
from backend.tasks import send_daily_reminders, send_monthly_reports

celery_app = app.extensions['celery']

@celery_app.on_after_configure.connect
def setup_periodic_tasks(sender, **kwargs):
    # every 10 seconds
    # sender.add_periodic_task(10.0, email_reminder.s('students@gmail', 'reminder to login', '<h1> hello everyone </h1>') )

    # daily message at 6:55 pm, everyday
    sender.add_periodic_task(
        #crontab(hour=22, minute=33),
        60.0,
        send_daily_reminders.s(),
        name='send-daily-reminder'
    )
    
    # Monthly report on 1st at 9 AM
    sender.add_periodic_task(
        crontab(month_of_year=10,day_of_month=1, hour=9, minute=0),
        send_monthly_reports.s(),
        name='monthly-report'
    )