# Contributing to News Summary Assistant

First off, thank you for considering contributing to the News Summary Assistant! It's people like you that make the open-source community such a great place to learn, inspire, and create.

## 1. Where to Start
- **Bug Reports & Feature Requests:** Please use the GitHub Issue Tracker. Check if your issue has already been reported before creating a new one.
- **Discussions:** Feel free to open a Discussion for broader ideas or architectural questions.

## 2. Setting Up for Local Development
1. **Fork the Repository** on GitHub.
2. **Clone your fork locally:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/news-summary-assistant.git
   ```
3. **Backend Setup (FastAPI):**
   ```bash
   cd api
   python -m venv venv
   source venv/bin/activate  # Or `venv\Scripts\activate` on Windows
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```
4. **Frontend Setup (React):**
   ```bash
   cd web
   npm install
   npm run dev
   ```

## 3. Making Changes
- **Create a Branch:** `git checkout -b feature/your-feature-name`
- **Write Tests:** Ensure you write tests for the backend (pytest) or frontend as applicable.
- **Commit Messages:** Use conventional commits (e.g., `feat: add new scraper`, `fix: resolve CORS issue`).

## 4. Submitting a Pull Request
- Push your branch to your fork.
- Open a Pull Request against the `main` branch of this repository.
- Ensure all CI tests pass.
- Provide a clear and descriptive PR summary.

We look forward to reviewing your contributions!
