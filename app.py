from flask import Flask, jsonify, request
from models import db, Task, Comment
from werkzeug.exceptions import NotFound

def create_app(test_config: dict = None):
    app = Flask(__name__)
    if test_config:
        app.config['SQLALCHEMY_DATABASE_URI'] = test_config.get('DATABASE_URI')
    else:
        app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    @app.before_first_request
    def create_tables():
        db.create_all()

    @app.route('/tasks/<int:task_id>/comments', methods=['GET'])
    def list_comments(task_id):
        comments = Comment.query.filter_by(task_id=task_id).order_by(Comment.created_at).all()
        return jsonify([{
            'id': c.id,
            'task_id': c.task_id,
            'content': c.content,
            'author': c.author
        } for c in comments]), 200

    @app.route('/tasks/<int:task_id>/comments', methods=['POST'])
    def add_comment(task_id):
        payload = request.get_json() or {}
        content = payload.get('content')
        if not content:
            return jsonify({'error': 'content required'}), 400

        task = Task.query.get(task_id)
        if not task:
            task = Task(id=task_id, title=f"Task {task_id}")
            db.session.add(task)
            db.session.flush()

        comment = Comment(task_id=task.id, content=content, author=payload.get('author'))
        db.session.add(comment)
        db.session.commit()
        return jsonify({'id': comment.id}), 201

    @app.route('/comments/<int:comment_id>', methods=['PUT'])
    def edit_comment(comment_id):
        comment = Comment.query.get(comment_id)
        if not comment:
            raise NotFound()
        payload = request.get_json() or {}
        content = payload.get('content')
        if not content:
            return jsonify({'error': 'content required'}), 400
        comment.content = content
        db.session.commit()
        return jsonify({'id': comment.id})

    @app.route('/comments/<int:comment_id>', methods=['DELETE'])
    def delete_comment(comment_id):
        comment = Comment.query.get(comment_id)
        if not comment:
            raise NotFound()
        db.session.delete(comment)
        db.session.commit()
        return jsonify({'deleted': comment_id}), 200

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
