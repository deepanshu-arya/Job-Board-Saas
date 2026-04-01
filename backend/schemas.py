from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str

class JobCreate(BaseModel):
    title: str
    description: str
    location: str
    salary: str

class ApplyJob(BaseModel):
    job_id: int
    user_email: str