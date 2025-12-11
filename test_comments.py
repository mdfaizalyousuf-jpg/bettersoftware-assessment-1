import pytest
from app import create_app
from models import db, Task

@pytest.fixture
def app():
    app = create_app(test_config={'DATABASE_URI': 'sqlite:///:memory:'})
    with app.app_context():
        db.create_all()
        db.session.add(Task(title='Sample'))
        db.session.commit()
    yield app

@pytest.fixture
def client(app):
    return app.test_client()

def test_add(client):
    r = client.post('/tasks/1/comments', json={'content': 'Hello'})
    assert r.status_code == 201

def test_list(client):
    client.post('/tasks/1/comments', json={'content': 'Hello'})
    r = client.get('/tasks/1/comments')
    assert r.status_code == 200
