# RepoMind - VS Code

This version keeps the original Stitch screen structure and visual designs. The project now has a single entry point: `index.html`.

## Run in VS Code

1. Extract the ZIP.
2. Open the `stitch_repomind` folder in VS Code.
3. Open `index.html`.
4. Right-click it and choose **Open with Live Server**.
5. RepoMind opens in one browser tab. Use the existing navigation inside the screens to move between the available pages.

No npm or Next.js setup is required. Tailwind CSS and Google Fonts are loaded from their existing CDN links, so internet access is recommended.

## Structure

- `index.html` - single entry point
- `ai_assistant_repomind/` - AI Assistant screen
- `chat_assistant/` - Chat Assistant screen
- `explorer_react/` - Repository Explorer
- `architecture_react_reconciler/` - Architecture screen
- `insights_facebook_react/` - Repository Insights
- `contributors_facebook_react/` - Contributors screen
- `repomind_ai_codebase_intelligence/` - Codebase Intelligence screen
- `deep_space_intelligence/` - original design notes
- `repomind_logo/` - original logo asset

The original HTML screens are preserved. The only functional addition is routing so the existing navigation can switch screens while the app is opened through the single `index.html` entry point.


## Backend-enabled run

This build keeps the existing screen folders and HTML structure, and adds a lightweight Node.js backend.

1. Install Node.js if needed.
2. Open this folder in VS Code.
3. Open Terminal and run `npm start`.
4. Open `http://localhost:3000` in your browser.

No `npm install` is required because the backend uses Node.js built-in modules only.

### Local API features
- `GET /api/health` backend status
- `POST /api/chat` persistent local chat endpoint
- `GET /api/history` chat, analysis, and search history
- `POST /api/analyze` analysis records
- `GET /api/search?q=...` local search endpoint scaffold

Data is stored locally in `data/store.json`. The UI design is unchanged; the shared `backend-client.js` only adds behavior to existing chat/search controls.


## Updated navigation
Open `index.html` through the Node server. Dashboard is the default screen, and the sidebar now includes Dashboard and Global Search. Global Search uses the local backend to search project files. A local favicon is included so no external builder branding is used.
