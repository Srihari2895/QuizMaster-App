import redis
import os

r = redis.Redis.from_url(os.getenv("REDIS_URL", "redis://localhost:6379/0"))

def mark_user_visited(user_id):
    r.set(f"user:{user_id}:visited", "1", ex=86400)  

def has_recent_visit(user_id):
    return r.exists(f"user:{user_id}:visited")
