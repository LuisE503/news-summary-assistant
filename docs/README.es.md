# Asistente de Resumen de Noticias 📰✨

<div align="center">
  <img src="../web/public/favicon.svg" alt="Logo" width="100"/>
  <br/>
  <i>Ve al grano. Obtén resúmenes instantáneos de cualquier artículo.</i>
  <br/>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
</div>

## Características
- **Resumen AI:** Usa NLP para extraer resúmenes de 3-5 frases.
- **UI Premium:** Tema oscuro con glassmorphism hecho en React.
- **Multilingüe:** 7 idiomas integrados con auto-detección.
- **PWA:** Instalable en móvil y escritorio con caché offline.
- **Privacidad:** El historial se guarda localmente en tu navegador.

## Inicio Rápido

### 1. Backend API
```bash
cd api
python -m venv venv
source venv/bin/activate  # Windows: .\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### 2. Frontend
```bash
cd web
npm install
npm run dev
```

## Despliegue
- **Frontend:** Compatible con GitHub Pages / Vercel (`npm run build`). Configura `VITE_API_URL`.
- **Backend:** Usa el `infra/Dockerfile` para desplegar en Render/Railway.
