from fastapi import APIRouter
from api.schemas import UserCreate, UserLogin
router = APIRouter()

@router.post("/login")
def login(user: UserLogin):
    return {"token": "mock-jwt-token-for-user", "username": user.username}

@router.post("/signup")
def signup(user: UserCreate):
    return {"message": "User created successfully", "username": user.username}
