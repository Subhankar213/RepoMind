# RepoMind Backend

The original HTML folders and visual structure are preserved. A lightweight Node.js backend has been added at the project root.

## Run
1. Install Node.js if needed.
2. Open this folder in VS Code.
3. Open Terminal and run `npm start`.
4. Open `http://localhost:3000`.

No `npm install` is required because the backend uses Node.js built-in modules only.

## Local API
- `GET /api/health` - backend status
- `POST /api/chat` - chat endpoint placeholder for future AI integration
- `GET/POST /api/history` - persistent local prompt/history storage
- `GET/POST /api/repositories` - persistent repository list
- `POST /api/analyze` - repository analysis endpoint scaffold

Data is stored locally in `backend/data/store.json`.

The browser also exposes `window.RepoMindAPI` for connecting existing UI controls without redesigning pages.
