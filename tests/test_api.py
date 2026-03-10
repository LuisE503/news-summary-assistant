from fastapi.testclient import TestClient
from api.main import app
import pytest

client = TestClient(app)

class TestNewsSummaryAPI:
    def test_health_check(self):
        """1. Verify API is running"""
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok"}

    def test_summarize_valid_url(self):
        """2. Verify it can summarize a real news article"""
        # Using a reliable public article URL for testing
        test_url = "https://en.wikipedia.org/wiki/Artificial_intelligence"
        response = client.post("/summarize", json={"url": test_url})
        
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert data["url"] == test_url
        assert "Artificial" in data["title"]
        assert len(data["summary"]) > 0

    def test_summarize_invalid_url_format(self):
        """3. Verify error handling for malformed URLs"""
        response = client.post("/summarize", json={"url": "not-a-real-url"})
        
        # Pydantic HttpUrl validation should catch this
        assert response.status_code == 422
        
    def test_summarize_unreachable_url(self):
        """4. Verify error handling for websites that don't exist"""
        response = client.post("/summarize", json={"url": "http://this-website-definitely-does-not-exist-12345.com/article"})
        
        # FastAPI should catch the newspaper3k exception
        assert response.status_code == 400
        data = response.json()
        assert "detail" in data
        
    def test_missing_payload(self):
        """5. Verify error handling when payload is missing"""
        response = client.post("/summarize", json={})
        
        # Pydantic should complain about missing 'url' field
        assert response.status_code == 422
