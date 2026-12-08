import os
import secrets
import sqlite3
from collections.abc import AsyncIterator, Iterator
from contextlib import asynccontextmanager, contextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated, Literal

import jwt
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field

from .catalog import GAMES, Game


class Login(BaseModel):
    username: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=1, max_length=256)


class Session(BaseModel):
    access_token: str
    token_type: Literal["bearer"] = "bearer"


@contextmanager
def database(path: Path) -> Iterator[sqlite3.Connection]:
    connection = sqlite3.connect(path)
    try:
        with connection:
            yield connection
    finally:
        connection.close()


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    path = Path(os.getenv("TABLETOP_DB_PATH", Path(__file__).parent / "data" / "tabletop.sqlite3"))
    path.parent.mkdir(parents=True, exist_ok=True)
    with database(path) as db:
        db.execute("CREATE TABLE IF NOT EXISTS shelf (owner TEXT, game_id INTEGER, PRIMARY KEY(owner, game_id))")
        db.execute("CREATE TABLE IF NOT EXISTS settings (name TEXT PRIMARY KEY, value TEXT NOT NULL)")
        db.execute("INSERT OR IGNORE INTO settings VALUES ('jwt_secret', ?)", (secrets.token_urlsafe(48),))
        secret = db.execute("SELECT value FROM settings WHERE name = 'jwt_secret'").fetchone()[0]
    app.state.db_path = path
    app.state.secret = os.environ.get("TABLETOP_JWT_SECRET") or secret
    app.state.demo_password = os.environ.get("TABLETOP_DEMO_PASSWORD") or "Tabletop2026"
    yield


app = FastAPI(title="Каталог настольных игр", version="1.0", lifespan=lifespan)
bearer = HTTPBearer(auto_error=False)
Credentials = Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)]


def unauthorized(message: str) -> HTTPException:
    return HTTPException(401, message, headers={"WWW-Authenticate": "Bearer"})


def current_user(request: Request, credentials: Credentials) -> str:
    if credentials is None:
        raise unauthorized("Войдите, чтобы открыть личную полку.")
    try:
        claims = jwt.decode(credentials.credentials, request.app.state.secret, algorithms=["HS256"],
                            options={"require": ["exp", "sub"]})
    except jwt.InvalidTokenError:
        raise unauthorized("Сессия истекла или недействительна. Войдите снова.") from None
    if claims["sub"] != "demo":
        raise unauthorized("Пользователь не найден.")
    return claims["sub"]


User = Annotated[str, Depends(current_user)]


@app.post("/api/login")
def login(body: Login, request: Request) -> Session:
    password_matches = secrets.compare_digest(body.password.encode(), request.app.state.demo_password.encode())
    if body.username != "demo" or not password_matches:
        raise unauthorized("Неверное имя пользователя или пароль.")
    now = datetime.now(timezone.utc)
    token = jwt.encode({"sub": "demo", "iat": now, "exp": now + timedelta(hours=4)},
                       request.app.state.secret, algorithm="HS256")
    return Session(access_token=token)


@app.get("/api/games")
def games() -> list[Game]:
    return list(GAMES)


@app.get("/api/games/{game_id}")
def game(game_id: int) -> Game:
    for entry in GAMES:
        if entry.id == game_id:
            return entry
    raise HTTPException(404, "Игра не найдена.")


def read_shelf(db: sqlite3.Connection, owner: str) -> list[Game]:
    ids = {row[0] for row in db.execute("SELECT game_id FROM shelf WHERE owner = ?", (owner,))}
    return [entry for entry in GAMES if entry.id in ids]


@app.get("/api/shelf")
def shelf(request: Request, owner: User) -> list[Game]:
    with database(request.app.state.db_path) as db:
        return read_shelf(db, owner)


@app.put("/api/shelf/{game_id}")
def save(game_id: int, request: Request, owner: User) -> list[Game]:
    game(game_id)
    with database(request.app.state.db_path) as db:
        db.execute("INSERT OR IGNORE INTO shelf VALUES (?, ?)", (owner, game_id))
        return read_shelf(db, owner)


@app.delete("/api/shelf/{game_id}")
def remove(game_id: int, request: Request, owner: User) -> list[Game]:
    game(game_id)
    with database(request.app.state.db_path) as db:
        db.execute("DELETE FROM shelf WHERE owner = ? AND game_id = ?", (owner, game_id))
        return read_shelf(db, owner)
