# CivicBridge: The New Citizen Election Assistant

CivicBridge is an interactive, accessible, and dynamic election assistant specifically designed for **New Citizens and First-Time Voters**. 

## The Vertical & Challenge
This demographic often faces confusing political terminology, strict state-specific deadlines, and complex registration steps. CivicBridge breaks down the election process into an easy-to-follow, personalized journey. We chose this vertical because navigating the U.S. election system can be overwhelming for those who didn't grow up with it.

## Approach and Logic
- **Smart & Dynamic**: The assistant uses `google-genai` (Gemini 2.5/3.1 Flash) with **Structured Outputs**. When a user asks a general question (e.g., "What is the Electoral College?"), it provides a simple text explanation. However, if the user asks a process-oriented question (e.g., "How do I register?"), the AI automatically generates a structured **Timeline** that the frontend renders visually.
- **Accessibility First**: The frontend uses semantic HTML, ARIA attributes (like `aria-live="polite"` for screen readers reading new chat messages), and high-contrast CSS colors. 
- **Google Services**: Powered entirely by Gemini via the new SDK, deployed on Google Cloud Run.

## Assumptions Made
- The user interacts in English (though Gemini can handle other languages, the UI is English-first).
- The timelines provided by Gemini are general U.S. guidelines; users are encouraged to check their specific state deadlines.
- The deployment is a stateless container, so chat history is maintained only in the current browser session.

## Architecture
- **Backend**: Python / FastAPI
- **AI**: Google GenAI SDK (Gemini)
- **Frontend**: Vanilla HTML/JS/CSS
- **Deployment**: Docker / Google Cloud Run

## How to Run Locally
1. Clone the repository.
2. Create a `.env` file with your `GEMINI_API_KEY`.
3. Install dependencies: `pip install -r requirements.txt`.
4. Run the app: `python app.py`.
5. Open `http://localhost:8080`.
