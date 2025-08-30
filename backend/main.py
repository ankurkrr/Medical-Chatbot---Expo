from fastapi import FastAPI
from pydantic import BaseModel
from chatbot import Chatbot
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()



# You can change model name here to e.g. "mistralai/Mistral-7B-Instruct-v0.1"
bot = Chatbot(model_name="deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B")

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat(req: ChatRequest):
    print("Prompt Type:", req.prompt_type)
    print("User Input:", req.user_input)
    print("Received request:", req.message)
    try:
        reply = bot.chat(req.message)
        print("Bot reply:", reply)
        return {"response": reply}  # Fixed: "response" is now a string key
    except Exception as e:
        print(f"Error: {e}")
        return {"error": "An unexpected error occurred. Please try again later."}
    
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or whitelist specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)