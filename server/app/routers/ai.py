from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.services.llm import llm

router = APIRouter(
    prefix="/ai",
    tags=["ai"],
    responses={404: {"description": "Not found"}},
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]
    context: Optional[str] = None

@router.post("/chat")
async def chat(request: ChatRequest):
    """
    Standard chat endpoint.
    If context is provided, it is prepended as a system message (simplified RAG).
    """
    messages_payload = [m.dict() for m in request.messages]
    
    if request.context:
        system_msg = {
            "role": "system", 
            "content": f"Use the following context to answer:\n{request.context}"
        }
        messages_payload.insert(0, system_msg)

    # Basic non-streaming response for MVP
    response = llm.chat(messages=messages_payload)
    
    if hasattr(response, 'get'):
        return response.get('message', {'content': 'Error processing response'})
    return response['message']

@router.get("/status")
async def ai_status():
    try:
        # Simple ping to check if Ollama is responsive
        llm.generate("hello") 
        return {"status": "connected", "model": llm.model}
    except:
        return {"status": "disconnected", "detail": "Ollama not reachable"}
