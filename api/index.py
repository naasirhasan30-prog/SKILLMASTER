import os, sys, re, secrets, hashlib, datetime as dt
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from sqlalchemy import create_engine, String, ForeignKey, UniqueConstraint, select, func, case
from sqlalchemy.pool import NullPool
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session

url = os.getenv("DATABASE_URL", "postgresql://skill:skill@localhost:5432/skill")
url = "postgresql+psycopg://" + url.split("://", 1)[1]
engine = create_engine(url, poolclass=NullPool)
now = lambda: dt.datetime.utcnow()

class Base(DeclarativeBase): pass
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(30), unique=True)
    pw: Mapped[str]
    role: Mapped[str] = mapped_column(default="student")
class Token(Base):
    __tablename__ = "tokens"
    hash: Mapped[str] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    expires: Mapped[dt.datetime]
class Done(Base):
    __tablename__ = "progress"
    __table_args__ = (UniqueConstraint("user_id", "lesson"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    lesson: Mapped[str]
    at: Mapped[dt.datetime] = mapped_column(default=now)

Base.metadata.create_all(engine)
app = FastAPI(title="SkillMaster")

def db():
    with Session(engine) as s: yield s

sha = lambda t: hashlib.sha256(t.encode()).hexdigest()
def hashpw(p, salt=None):
    salt = salt or secrets.token_hex(16)
    return salt + "$" + hashlib.scrypt(p.encode(), salt=salt.encode(), n=2**14, r=8, p=1).hex()

def user(authorization: str = Header(""), s: Session = Depends(db)):
    t = s.get(Token, sha(authorization.removeprefix("Bearer ")))
    if not t or t.expires < now(): raise HTTPException(401, "Please sign in")
    return s.get(User, t.user_id)

class Creds(BaseModel):
    name: str = Field(min_length=3, max_length=30)
    password: str = Field(min_length=8, max_length=100)

def issue(s, u):
    t = secrets.token_urlsafe(32)
    s.add(Token(hash=sha(t), user_id=u.id, expires=now() + dt.timedelta(days=7))); s.commit()
    return {"token": t}

@app.post("/api/register")
def register(c: Creds, s: Session = Depends(db)):
    if s.scalar(select(User).where(User.name == c.name)): raise HTTPException(409, "Name taken")
    u = User(name=c.name, pw=hashpw(c.password)); s.add(u); s.commit()
    return issue(s, u)

@app.post("/api/login")
def login(c: Creds, s: Session = Depends(db)):
    u = s.scalar(select(User).where(User.name == c.name))
    if not u or not secrets.compare_digest(u.pw, hashpw(c.password, u.pw.split("$")[0])):
        raise HTTPException(401, "Wrong name or password")
    return issue(s, u)

def says(log, text=None): return any(k == "say" and (text is None or v == text) for k, v in log)
def path(log): return [v for k, v in log if k in ("move", "jump")]
REWARD = {"site1": (50, 30), "web1": (50, 30), "eng1": (40, 30), "net1": (70, 50)}
CHECKS = {
    "site1": lambda a: all(t in str(a).lower() for t in ("<h1", "<p")),
    "eng1": lambda a: a == "engulfing", "net1": lambda a: str(a).strip() == "192.168.1.50",
    "py1": lambda a: says(a), "py2": lambda a: bool(path(a)) and max(path(a)) >= 5 and 3 not in path(a),
    "py3": lambda a: says(a, "6"),
    "fx1": lambda a: a == "bullish", "fx2": lambda a: a == "hammer", "fx3": lambda a: str(a).strip() == "2",
    "cy1": lambda a: a == "SM{linux}", "cy2": lambda a: str(a).strip().upper() == "SALAAM",
    "cy3": lambda a: a == "parameterized",
    "web1": lambda a: all(t in str(a).lower() for t in ("<h1", "<button")) and bool(re.search(r"<p[^>]*>[^<]*together we can build amazing skills!", str(a).lower())),
}

class Answer(BaseModel):
    lesson: str
    answer: object

@app.post("/api/complete")
def complete(a: Answer, u: User = Depends(user), s: Session = Depends(db)):
    if a.lesson not in CHECKS: raise HTTPException(404, "Unknown lesson")
    done = set(s.scalars(select(Done.lesson).where(Done.user_id == u.id)))
    world, n = a.lesson[:-1], int(a.lesson[-1])
    if n > 1 and f"{world}{n-1}" not in done: raise HTTPException(403, "Finish the previous level first")
    try: ok = CHECKS[a.lesson](a.answer)
    except (TypeError, ValueError): ok = False
    if ok and a.lesson not in done:
        s.add(Done(user_id=u.id, lesson=a.lesson)); s.commit()
    return {"correct": ok}

@app.get("/api/me")
def me(u: User = Depends(user), s: Session = Depends(db)):
    rows = list(s.scalars(select(Done).where(Done.user_id == u.id)))
    points = func.sum(case(*[(Done.lesson == k, v[0]) for k, v in REWARD.items()], else_=100))
    board = s.execute(select(User.name, points).join(Done)
                      .group_by(User.id).order_by(points.desc()).limit(10)).all()
    return {"name": u.name, "role": u.role, "done": [r.lesson for r in rows],
            "xp": sum(REWARD.get(r.lesson, (100, 25))[0] for r in rows),
            "coins": sum(REWARD.get(r.lesson, (100, 25))[1] for r in rows),
            "daily": any(r.at.date() == now().date() for r in rows),
            "board": [list(r) for r in board]}

@app.get("/api/students")
def students(u: User = Depends(user), s: Session = Depends(db)):
    if u.role != "teacher": raise HTTPException(403, "Teachers only")
    return list(s.scalars(select(User.name).where(User.role == "student")))

if __name__ == "__main__" and sys.argv[1:2] == ["promote"]:
    with Session(engine) as s:
        s.scalar(select(User).where(User.name == sys.argv[2])).role = "teacher"; s.commit()
