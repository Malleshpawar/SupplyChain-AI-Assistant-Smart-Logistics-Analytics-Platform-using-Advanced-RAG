from pydantic import BaseModel
from typing import Optional


class LoginRequest(BaseModel):

    email: str

    password: str


class User(BaseModel):

    id: Optional[int]

    name: str

    email: str

    role: str