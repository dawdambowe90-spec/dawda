import ollama
from typing import List, Dict, Optional

class LLMService:
    def __init__(self, model: str = "llama3"):
        self.model = model

    def chat(self, messages: List[Dict[str, str]], stream: bool = False):
        try:
            return ollama.chat(model=self.model, messages=messages, stream=stream)
        except Exception as e:
            print(f"Error connecting to Ollama: {e}")
            return {"role": "assistant", "content": "I'm having trouble connecting to my brain (Ollama). Please make sure it's running."}

    def generate(self, prompt: str):
        try:
            return ollama.generate(model=self.model, prompt=prompt)
        except Exception as e:
            return {"response": "Error: AI Brain offline."}

llm = LLMService()
