# CivicBridge: The New Citizen Election Assistant

CivicBridge is an interactive, accessible, and dynamic election assistant specifically designed for **New Citizens and First-Time Voters**. This demographic often faces confusing political terminology, strict state-specific deadlines, and complex registration steps. CivicBridge breaks down the election process into an easy-to-follow, personalized journey.

## User Review Required

> [!IMPORTANT]
> Please review the chosen vertical and tech stack below. I will need a few details from you before we can begin implementation.

## Open Questions

1. **Gemini API Key**: Please provide your `GEMINI_API_KEY`. (I will need this to test the application locally before deployment).
2. **Google Cloud Project**: What is your Google Cloud Project ID that we will use for the Cloud Run deployment?
3. **GitHub Repository**: Have you already created an empty GitHub repository for this project? If so, please provide the link. If not, I can initialize the local git repository and guide you on pushing it to GitHub.

## Proposed Architecture

- **Backend**: Python with `FastAPI` to serve the API and static files.
- **AI Agent**: Google's new `google-genai` SDK. The agent will be given a specific persona to explain complex terms simply, and will use structured outputs to generate personalized voting timelines.
- **Frontend**: Vanilla HTML/JS/CSS. This ensures maximum control over **Accessibility** (WCAG compliance, screen reader support, semantic HTML) and **Performance**.
- **Containerization**: `Docker` for seamless deployment.
- **Hosting**: Google Cloud Run.

## Proposed Changes

### Backend (Python/FastAPI)
#### [NEW] `app.py`
The main FastAPI application. It will serve the frontend and provide an API endpoint `/api/chat` that communicates with the Gemini model.
#### [NEW] `requirements.txt`
Dependencies: `fastapi`, `uvicorn`, `google-genai`, `pydantic`.
#### [NEW] `agent.py`
Encapsulates the Gemini interaction logic, system instructions, and timeline generation tools.

### Frontend
#### [NEW] `static/index.html`
The accessible user interface featuring a chat window and a dynamic timeline visualizer.
#### [NEW] `static/style.css`
Aesthetic, modern, and accessible styling (high contrast support, large text).
#### [NEW] `static/script.js`
Handles user interactions, API calls to the backend, and dynamic UI updates.

### Deployment & Docs
#### [NEW] `Dockerfile`
Standard Python Dockerfile to containerize the FastAPI app.
#### [NEW] `README.md`
A comprehensive README explaining the vertical, logic, assumptions, and deployment instructions, fulfilling the challenge requirements.

## Verification Plan

### Automated/Local Tests
- Run the FastAPI server locally and interact with the assistant to ensure logical decision-making based on user context.
- Verify the generated timelines for edge cases.

### Manual Verification
- Test UI accessibility with keyboard navigation.
- Build and run the Docker container locally to simulate production.
- Deploy to Google Cloud Run and verify the live public URL.
