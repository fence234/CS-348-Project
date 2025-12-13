# app.py

import datetime
from flask import Flask, jsonify, request
from flask_sqlalchemy_lite import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_cors import CORS, cross_origin
from flask import request\

from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import Mapped, DeclarativeBase
from sqlalchemy import Integer, String, DateTime, ForeignKey, func, select, update, Index
import logging

app = Flask(__name__)
app.secret_key = b'root'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config["SQLALCHEMY_ENGINES"] = {"default": "sqlite:///app.db"}
app.json.compact = False

CORS(app, origins=["https://localhost:5173"])

db = SQLAlchemy(app)
logging.getLogger('flask_cors').level = logging.DEBUG

class Base(DeclarativeBase):
    pass

#DATABASE SECTION
class User(Base):
  __tablename__ = 'users' 
  uid: Mapped[int] = mapped_column(Integer, primary_key=True)
  username: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
  password: Mapped[str] = mapped_column(String(20), nullable=False)
  bio: Mapped[str] = mapped_column(String(150))
  signature: Mapped[str] = mapped_column(String(50))

  def to_json(self):
      return {
            "uid": self.uid,
            "username": self.username,
            "bio": self.bio,
            "signature": self.signature
      }

class Message(Base):
  __tablename__ = 'messages'
  mid: Mapped[int] = mapped_column(Integer, primary_key=True)
  body: Mapped[str] = mapped_column(String(2500))
  post_time: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now())

  def to_json(self):
        return {
            "mid": self.mid,
            "body": self.body,
            "post_time": self.post_time
        }

class Board(Base):
  __tablename__ = 'boards'
  bid: Mapped[int] = mapped_column(Integer, primary_key=True)
  boardname: Mapped[str] = mapped_column(String(80), unique=True)
  desc: Mapped[str] = mapped_column(String(2000))
  def to_json(self):
      return {
          "bid": self.bid,
          "name": self.boardname,
          "desc": self.desc
      }

class Posts(Base):
   __tablename__ = 'posts'
   uid: Mapped[int] = mapped_column(ForeignKey("users.uid"), primary_key=True)
   mid: Mapped[int] = mapped_column(ForeignKey("messages.mid"), primary_key=True)
   bid: Mapped[int] = mapped_column(ForeignKey("boards.bid"), primary_key=True)
   timestamp: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now())

Index("users_index", User.uid, User.username)
Index("posts_messages_index", Posts.mid, Posts.timestamp)
Index("posts_users__index", Posts.uid, Posts.timestamp)

bcrypt = Bcrypt(app)

#ROUTING SECTION
@app.route('/api/users', methods=['GET', 'POST'])
@cross_origin()
def user():
    if request.method == 'GET':
        pass
    if request.method == 'POST':
            data = request.get_json()
            user = User(
            username=data['username'],
            bio=data['bio'],
            signature=data['signature'],
            )
            db.session.add(user)
            db.session.commit()
                
            return jsonify({
                "uid": user.uid,
                "username": user.username,
                "bio": user.bio,
                "signature": user.signature
            }), 201

@app.route('/api/users/<uid>', methods=['GET', 'PATCH', 'DELETE'])
@cross_origin()
def users(uid):
    if request.method == 'GET':
        res = db.session.scalar(select(User).where(User.uid==uid))
        return jsonify({
            'uid': res.uid,
            'username': res.username,
            'bio': res.bio,
            'signature': res.signature
        })
    elif request.method == 'PATCH':
        pass
    elif request.method == 'DELETE':
        pass

@app.route('/api/users/login', methods=['POST'])
@cross_origin()
def login():
    if request.method == 'POST':
        data = request.get_json()
        user = db.session.scalar(select(User).where(User.username==data['username']))
        if user.password == data['password']:
            print("login successful\n")
            return jsonify({
                'uid': user.uid
            }), 200
        else:
            print("login failed\n")
            return jsonify({}), 403

@app.route('/api/messages', methods=['GET', 'POST'])
@cross_origin()
def messages():
    if request.method == 'GET':
        pass
    if request.method == 'POST':
        data = request.get_json()
        print("going to post message with data " + data['body'])
        message = Message(
            body = data['body']
        )
        db.session.add(message)
        db.session.commit()

        return jsonify({
            'mid': message.mid,
            'body': message.body,
            'post_time': message.post_time
        })

@app.route('/api/messages/<mid>', methods=['GET', 'PATCH', 'DELETE'])
@cross_origin()
def message(mid):
    if request.method == 'GET':
        res = db.session.scalar(select(Message).where(Message.mid==mid))
        return jsonify({
            'mid': res.mid,
            'body': res.body,
            'post_time': res.post_time
        }), 201
    elif request.method == 'PATCH':
        data = request.get_json()
        print("data is" + str(data))
        db.session.execute(update(Message).where(Message.mid == mid).values(body=data['body']))
        db.session.commit()

        return jsonify({}), 204
    elif request.method == 'DELETE':
        db.session.delete(db.session.scalar(select(Message).where(Message.mid == mid)))
        db.session.delete(db.session.scalar(select(Posts).where(Posts.mid == mid)))
        db.session.commit()

        return jsonify({}), 204

@app.route('/api/boards', methods=['GET', 'POST'])
@cross_origin()
def boards():
    print(request)
    if request.method == 'GET':
        res = db.session.scalars(select(Board).order_by(Board.bid))
        return jsonify([{
            'bid': b.bid,
            'boardname': b.boardname,
            'desc': b.desc
        } for b in res])
    if request.method == 'POST':
        data = request.get_json()
        board = Board(
            boardname = data['boardname'],
            desc = data['desc']
        )
        db.session.add(board)
        db.session.commit()

        print(f"Parsed data: {board}")

        return jsonify ({
            'bid': board.bid,
            'boardname': board.boardname,
            'desc': board.desc
        })

@app.route('/api/boards/<bid>', methods=['GET'])
@cross_origin()
def board(bid):
    if request.method == 'GET':
        res = db.session.scalar(select(Board).where(Board.bid == bid))
        return jsonify({
            'bid': res.bid,
            'boardname': res.boardname,
            'desc': res.desc
        }), 201

@app.route('/api/boards/<bid>/messages', methods=['GET'])
@cross_origin()
def get_messages_by_board(bid):
    if request.method == 'GET':
        print("starting get messages by board\n")
        messages = db.session.scalars(select(Message)
                .join(Posts, Message.mid == Posts.mid)
                .where(Posts.bid == bid)
                .order_by(Message.post_time)
        ).all()
        return jsonify([{
            'mid': m.mid,
            'body': m.body,
            'post_time': m.post_time
        } for m in messages]), 200

@app.route('/api/boards/<bid>/users', methods=['GET'])
@cross_origin()
def get_users_by_board(bid):
    if request.method == 'GET':
        print("starting get users by board")
        users = db.session.scalars(select(User)
            .join(Posts, User.uid == Posts.uid)
            .where(Posts.bid == bid)
            .order_by(User.uid)
        ).all()

        return jsonify([{
            'uid': u.uid,
            'username': u.uid,
            'bio': u.bio,
            'signature': u.signature
        } for u in users]), 200

@app.route('/api/filter', methods=['GET'])
@cross_origin()
def filter_messages():
    if request.method == 'GET':
        #get args
        print(str(request.args))
        start = request.args.get('start_date')
        end = request.args.get('end_date')
        user = request.args.get('uid')

        #build query
        q = select(Message).join(Posts, Message.mid == Posts.mid)
        if start:
            start_arr = start.split('-')
            start_date = datetime.datetime(int(start_arr[0]), int(start_arr[1]), int(start_arr[2]), 0, 0, 0, 0)
            if not start_date:
                print("error: not valid start date\n")
                return jsonify({}), 403
            q = q.where(Message.post_time >= start_date)
        if end:
            end_arr = end.split('-')
            end_date = datetime.datetime(int(end_arr[0]), int(end_arr[1]), int(end_arr[2]), 0, 0, 0, 0)
            if not end_date:
                print("error: not valid end date\n")
                return jsonify({}), 403
            q = q.where(Message.post_time <= end_date)
        if user:
            print("uid is:" + user)
            q = q.where(Posts.uid == user)
        else:
            print("no args")
        
        #send
        res = db.session.scalars(q)
        return jsonify([{
            'mid': m.mid,
            'body': m.body,
            'post_time': m.post_time
        } for m in res])

@app.route('/api/posts', methods=['GET', 'POST'])
@cross_origin()
def post():
    if request.method == 'GET':
        pass
    if request.method == 'POST':
        print("making post")
        data = request.get_json()
        print(data)
        post = Posts(
            uid = data['uid'],
            mid = data['mid'],
            bid = data['bid']
        )

        db.session.add(post)
        db.session.commit()

        return jsonify({
            'uid': post.uid,
            'mid': post.mid,
            'bid': post.bid
        })

@app.route('/api/posts/<mid>', methods=['GET'])
@cross_origin()
def posts(mid):
    if request.method == 'GET':
        post = db.session.scalar(select(Posts).where(Posts.mid == mid))
        return jsonify({
            'uid': post.uid,
            'mid': post.mid,
            'bid': post.bid,
            'timestamp': post.timestamp
        })

if __name__ == '__main__':
    app.run(port=5000, debug=True, threaded=True)
