from fastapi import APIRouter, HTTPException

from database import get_connection

from models.user import LoginRequest

from auth.hashing import verify_password

from auth.jwt_handler import create_access_token


router = APIRouter()


@router.post("/login")
def login(user: LoginRequest):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM users
        WHERE email=%s
        """,
        (user.email,)
    )

    db_user = cursor.fetchone()

    print("===================================")
    print("Email received:", user.email)
    print("DB User:", db_user)
    print("===================================")

    conn.close()

    if db_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email"
        )

    print("Stored Hash:", db_user["password"])

    password_match = verify_password(
        user.password,
        db_user["password"]
    )

    print("Password Match:", password_match)

    if not password_match:
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_access_token(
        {
            "sub": db_user["email"],
            "role": db_user["role"]
        }
    )

    print("JWT Token Generated Successfully")

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": db_user["role"],
        "name": db_user["name"]
    }