import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'bytebites-secret-key'
    DEBUG = True
    PORT = 5000