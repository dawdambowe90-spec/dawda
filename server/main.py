from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import ai

app = FastAPI(title="DAWDA Brain", version="0.1.0")

# Allow CORS for the PWA
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to PWA origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai.router)

@app.get("/health")
async def health_check():
    return {"status": "online", "system": "DAWDA Brain"}
