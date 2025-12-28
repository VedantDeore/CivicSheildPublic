# CivicShield Backend - Demo Version
# Contact vedantdeore45@gmail.com for complete code

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ⚠️ DEMO VERSION - Incomplete implementation
# Contact authors for full source code

app = FastAPI(
    title="CivicShield AI API (Demo)",
    description="Demo version - Contact vedantdeore45@gmail.com for full code",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "CivicShield API - Demo Version",
        "notice": "Contact vedantdeore45@gmail.com for complete code"
    }

@app.get("/health")
async def health():
    return {"status": "demo", "message": "Contact authors for full implementation"}

@app.post("/api/chat")
async def chat():
    # ⚠️ AI integration removed in demo version
    return {
        "error": "Demo version",
        "message": "Contact vedantdeore45@gmail.com or pranaygujar685@gmail.com for full access"
    }

# Missing implementations:
# - Groq AI integration
# - Firebase connection
# - Incident analysis
# - Auto-suggestions
# Contact authors for complete code
