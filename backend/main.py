from fastapi import FastAPI
from pydantic import BaseModel
from generator import generate_website
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Prompt(BaseModel):
    description: str

@app.post("/generate")
def generate_site(prompt: Prompt):

    html_code = generate_website(prompt.description)

    return {"code": html_code}