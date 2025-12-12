# models.py
import datetime
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Integer, String, DateTime, ForeignKey, func
from sqlalchemy.orm import DeclarativeBase, mapped_column
from sqlalchemy.orm import Mapped
from .__init__.py import app


class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model=Base)

#DATABASE SECTION
class User(Base):
  __tablename__ = 'users' 
  uid: Mapped[int] = mapped_column(Integer, primary_key=True)
  username: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
  password: Mapped[str]
  bio: Mapped[str] = mapped_column(String(150))
  signature: Mapped[str] = mapped_column(String(50))

class Message(Base):
  __tablename__ = 'messages'
  mid: Mapped[int] = mapped_column(Integer, primary_key=True)
  body: Mapped[str] = mapped_column(String(2500))
  post_time: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now())

class Board(Base):
  __tablename__ = 'boards'
  bid: Mapped[int] = mapped_column(Integer, primary_key=True)
  boardname: Mapped[str] = mapped_column(String(80), unique=True)
  desc: Mapped[str] = mapped_column(String(2000))

class Posts(Base):
   __tablename__ = 'posts'
   uid: Mapped[int] = mapped_column(ForeignKey("users.uid"), primary_key=True)
   mid: Mapped[int] = mapped_column(ForeignKey("messages.mid"), primary_key=True)
   bid: Mapped[int] = mapped_column(ForeignKey("boards.bid"), primary_key=True)
   timestamp: Mapped[datetime.datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now())

def init_db():
   with app.appcontext():
      db.createall()