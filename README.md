# News Summary Assistant 📰✨

<div align="center">
  <img src="./web/public/favicon.svg" alt="Logo" width="100"/>
  <br/>
  <i>Cut through the noise. Get instant, AI-powered summaries of any news article.</i>
  <br/>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
  [![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
</div>

## Features
- **AI-Powered Summarization:** Uses NLP (`newspaper3k` & `nltk`) to extract 3-5 sentence summaries.
- **Premium UI:** Glassmorphism dark-theme dashboard built with React and Lucide icons.
- **Multi-language Support:** 7 languages built-in (EN, ES, FR, DE, PT, ZH, JA) with auto-detection.
- **Progressive Web App (PWA):** Installable on desktop and mobile, with offline caching for the UI.
- **Privacy First:** Summarization history is kept locally on your browser.

## Architecture
- `api/`: FastAPI Python backend for scraping and NLP.
- `web/`: React + Vite frontend SPA/PWA.
- `infra/`: Docker configuration for the API.

## Quick Start (Local Development)

### 1. Start the Backend API
```bash
cd api
python -m venv venv
source venv/bin/activate  # Windows: .\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
The API will run on `http://localhost:8000`.

### 2. Start the Frontend Web App
```bash
cd web
npm install
npm run dev
```
The UI will serve at `http://localhost:5173`.

## Deployment
- **Frontend (GitHub Pages/Vercel):** Connect the `/web` folder and set the build command to `npm run build`. Set the `VITE_API_URL` environment variable to your production backend URL.
- **Backend (Docker/Render):** Use the `infra/Dockerfile` in the root of the repository to build and deploy the FastAPI service.

## API Usage
**POST** `/summarize`
```json
{
  "url": "https://en.wikipedia.org/wiki/Artificial_intelligence"
}
```

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT License. See [LICENSE](LICENSE) for details.
