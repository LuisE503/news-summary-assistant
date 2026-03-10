FROM python:3.12-slim

WORKDIR /app

# Install system dependencies needed for lxml and newspaper3k
RUN apt-get update && apt-get install -y \
    build-essential \
    libxml2-dev \
    libxslt-dev \
    zlib1g-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy backend requirements
COPY api/requirements.txt .

# Install Python dependencies and explicitly download NLTK corpora
RUN pip install --no-cache-dir -r requirements.txt \
    && python -c "import nltk; nltk.download('punkt', quiet=True); nltk.download('punkt_tab', quiet=True)"

# Copy backend source
COPY api /app/api

EXPOSE 8000

ENV PYTHONPATH=/app

# Run FastAPI with Uvicorn
CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8000"]
