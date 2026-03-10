from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl
import uvicorn
from scraper import NewsScraper

app = FastAPI(
    title="News Summary Assistant API",
    description="Extracts and summarizes news articles",
    version="1.0.0"
)

# Enable CORS for frontend PWA
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize scraper 
scraper = NewsScraper()

class AnalyzeRequest(BaseModel):
    url: HttpUrl

class AnalyzeResponse(BaseModel):
    success: bool
    url: str
    title: str | None = None
    summary: str | None = None
    authors: list[str] | None = None
    publish_date: str | None = None
    top_image: str | None = None
    domain: str | None = None
    error: str | None = None

@app.post("/summarize", response_model=AnalyzeResponse)
async def summarize_news(request: AnalyzeRequest):
    """
    Receives a news URL, crawls it, and returns the 3-5 sentence NLP summary, title, and metadata.
    """
    url_str = str(request.url)
    result = scraper.extract(url_str)
    
    if not result.get("success"):
        raise HTTPException(status_code=400, detail=result.get("error", "Failed to parse article"))
        
    return result

@app.get("/health")
async def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
