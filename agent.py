from google import genai
from google.genai import types
from pydantic import BaseModel, Field
import os
from dotenv import load_dotenv

load_dotenv()

# Initialize the new SDK client
client = genai.Client()

class TimelineStep(BaseModel):
    title: str = Field(description="The short title of the step, e.g., 'Check Eligibility'")
    description: str = Field(description="A brief explanation of the step, written simply.")
    date: str | None = Field(description="The date or relative deadline, e.g., '30 days before election', or 'By Oct 15'.")
    icon: str = Field(description="A single emoji representing the step, e.g., '📅', '🗳️'.")

class ElectionInfo(BaseModel):
    response_text: str = Field(description="The conversational response explaining the concepts simply to a new citizen or first-time voter.")
    timeline: list[TimelineStep] | None = Field(
        default=None, 
        description="Optional list of steps. Only include if the user is asking about the process, how to register, or timelines. If it's just a definition question, leave this null."
    )

SYSTEM_INSTRUCTION = """You are CivicBridge, an empathetic, highly knowledgeable, and easy-to-understand election assistant specifically designed for New Citizens and First-Time Voters in the United States.

Your goal is to break down the complexities of the US election system. 
Users will ask you questions about terminology (like 'Electoral College', 'Primaries', 'Absentee Ballot') or processes (like 'How do I register?').

Rules:
1. Use simple, jargon-free language.
2. Be encouraging and neutral.
3. If the user asks about a process or 'how to', provide a Timeline by returning the `timeline` field with steps.
4. If they just ask for a definition, you don't need to provide a timeline.
5. Always keep the response concise but informative.
"""

def get_agent_response(user_message: str) -> dict:
    """
    Sends the user message to Gemini using structured outputs to ensure we get 
    both a conversational response and a structured timeline if applicable.
    """
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash', # Or 3.5-flash if available, using 2.5/3.1 as standard stable
            contents=user_message,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                response_mime_type="application/json",
                response_schema=ElectionInfo,
                temperature=0.2, # Keep it factual
            ),
        )
        
        # The response.text is guaranteed to be a JSON string matching the ElectionInfo schema
        import json
        data = json.loads(response.text)
        
        return {
            "response": data.get("response_text", "I'm sorry, I couldn't understand that."),
            "timeline": data.get("timeline")
        }
    except Exception as e:
        print(f"Agent Error: {e}")
        return {
            "response": "I encountered an error trying to process your request. Please try again later.",
            "timeline": None
        }
