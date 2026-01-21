export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

const API_URL = 'http://localhost:8000';

export const aiService = {
    async chat(messages: ChatMessage[], context?: string) {
        try {
            const res = await fetch(`${API_URL}/ai/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages, context })
            });

            if (!res.ok) throw new Error('AI Server error');

            const data = await res.json();
            return data; // { role: 'assistant', content: '...' }
        } catch (err) {
            console.error(err);
            return {
                role: 'assistant',
                content: "Basic offline mode: I cannot reach the AI Brain (PC Server). Please make sure `uvicorn main:app` is running on your PC."
            };
        }
    },

    async checkStatus() {
        try {
            const res = await fetch(`${API_URL}/health`);
            return res.ok;
        } catch {
            return false;
        }
    }
};
