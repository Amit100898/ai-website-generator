AI-Powered Website Generator

Project Overview
This project generates a simple responsive website from natural language input. 
The user enters a description and the system automatically generates HTML layout and displays a preview.

Technologies Used
Python
FastAPI
HTML
CSS
JavaScript

Architecture
User enters prompt
Frontend sends request to FastAPI backend
Backend generates website HTML
Frontend displays preview

Features
Natural language input
Automatic website generation
Live preview
Download generated website

How to Run

1. Install libraries
pip install fastapi uvicorn

2. Run backend
cd backend
python -m uvicorn main:app --reload

3. Open frontend/index.html in browser