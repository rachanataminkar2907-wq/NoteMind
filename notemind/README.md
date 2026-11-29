# NoteMind — AI-Powered Live Notes

NoteMind turns live lectures and meetings into structured notes, mind maps and meeting minutes.
It is a hackathon prototype designed to run **fully without any API keys** using a labelled demo mode.

> This project is **completely separate** from any other application in this repository. Everything
> lives inside this `notemind/` folder and does not read, write or reference any other project.

## Features

- **Live Lecture Mode** — enter subject/topic, record with start/pause/resume/stop, live transcript.
- **Speaker Focus** — attribute new speech to Faculty, a participant, yourself, or a custom person (e.g. "Prof. Rao"). True voice separation (diarization) needs a paid speech service; this prototype tags the selected speaker honestly.
- **Smart Notes** — generate notes with or without reference documents. Clearly separates Faculty explanations, document insights, and AI additions.
- **Automatic Mind Maps** — Mermaid mind maps generated from saved notes.
- **AI Learning Assistant** — chat about the current lecture/notes. Shows a clear message when the AI key is not set.
- **Meeting Mode** — record discussions and generate minutes, decisions, action items (owner + deadline) and a summary.
- **Notes & History** — save, search, edit, copy, delete and download notes / minutes as PDF.

## Tech Stack

- Frontend: React + Vite (React Router, Socket.IO client, Mermaid)
- Backend: Node.js + Express (Socket.IO, pdfkit, pdf-parse, mammoth, multer)
- Database: MongoDB (Mongoose)
- Containers: Docker + Docker Compose

## Quick Start (Docker — recommended)

```bash
cd notemind
docker compose up --build
```

Then open **http://localhost:8080**.

- Frontend (nginx) is served on port **8080**.
- Backend API runs on port 5000 (internal), proxied by nginx under `/api` and `/socket.io`.
- MongoDB runs as a container with a healthcheck; the backend waits for it.

Docker Compose includes health checks and `depends_on` conditions so the app starts in the right order.

For a hot-reload development stack (Vite dev server on port **5173**), opt in explicitly:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

## Quick Start (local development)

```bash
# backend
cd backend
npm install
npm run dev        # http://localhost:5000

# frontend (new terminal)
cd frontend
npm install
npm run dev        # http://localhost:5173 (proxies /api to :5000)
```

MongoDB must be reachable at `mongodb://localhost:27017/notemind`, or set `MONGO_URI`.

## Environment Variables

The app **starts with no `.env` file and no API keys**. Copy `.env.example` to `.env` only to override defaults.

| Variable | Purpose | Default |
| --- | --- | --- |
| `DEMO_MODE` | Enables labelled demo features | `true` |
| `LLM_API_KEY` | AI provider key (optional) | empty |
| `LLM_API_URL` | Chat completions endpoint | OpenAI-compatible |
| `LLM_MODEL` | Model name | `gpt-4o-mini` |
| `STT_API_KEY` | Speech service key (optional) | empty |
| `MONGO_URI` | MongoDB connection string | `mongodb://mongo:27017/notemind` |
| `PORT` | Backend port | `5000` |
| `CORS_ORIGIN` | Allowed origin | `*` |

If `LLM_API_KEY` is missing, the AI Assistant and note generation return a clear **"Key not set"** message and fall back to a built-in rule engine. No secret is ever hardcoded.

## Demo Mode

- On the **Dashboard**, click **Create sample lecture** / **Create sample meeting** / **Add sample materials**.
- In **Live Lecture** or **Meeting Mode**, use **Demo stream** to simulate live transcript updates.
- Demo segments are always labelled **simulated** and never pretend to be real microphone transcription.
- Speech recognition uses the browser Web Speech API (Chrome/Edge). Unsupported browsers show a clear message and point to demo mode.

## Demonstration Workflow

1. Open the Dashboard and view the working overview.
2. Create a sample lecture and watch transcript updates stream in.
3. Press **Generate notes** to build structured notes.
4. Generate notes without uploading any document (works standalone).
5. Upload a PDF/DOCX/TXT in **Study Materials**, attach it as lecture context, and regenerate notes to see document insights.
6. Open **Mind Maps** to view the auto-generated map.
7. In **AI Assistant**, ask a question about the lecture.
8. In **Meeting Mode**, generate minutes, decisions and action items.
9. Save, revisit (History) and download notes/minutes as PDF.

## Architecture

```
frontend (React/Vite)  --HTTP/WS-->  nginx  --/api,/socket.io-->  backend (Express + Socket.IO)  -->  MongoDB
```

- `backend/src/models` — Mongoose schemas (Material, Lecture, Meeting, MindMap).
- `backend/src/services` — AI (LLM + rule fallback), summarizer, document extraction, PDF.
- `backend/src/routes` — REST endpoints per resource.
- `backend/src/socket/live.js` — Socket.IO live/demo transcript streaming with persistence.
- `frontend/src/components` — reusable UI (Layout, Recorder, SpeakerPicker, NoteView, MindMapView…).
- `frontend/src/pages` — Dashboard, Live Lecture, Meeting Mode, Materials, Notes, Mind Maps, Assistant, History.

## Reliability

Microphone permission errors, unsupported browsers, oversize/unsupported uploads, empty inputs, network errors and unavailable services are all handled gracefully. If MongoDB is briefly unavailable the server still boots so the UI remains explorable.

## License

MIT — hackathon prototype.
