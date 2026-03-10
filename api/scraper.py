import os
import nltk
from newspaper import Article

# Disable tokenizers parallel processing warning
os.environ["TOKENIZERS_PARALLELISM"] = "false"

def ensure_nltk_corpora():
    """Ensure NLTK 'punkt' and 'punkt_tab' packages are downloaded for summarization."""
    try:
        nltk.data.find('tokenizers/punkt')
        nltk.data.find('tokenizers/punkt_tab')
    except LookupError:
        nltk.download('punkt', quiet=True)
        nltk.download('punkt_tab', quiet=True)

class NewsScraper:
    def __init__(self):
        ensure_nltk_corpora()
    
    def extract(self, url: str) -> dict:
        """
        Downloads, parses, and summarizes the article at the given URL.
        Returns a dictionary containing the title, summary (3-5 sentences),
        authors, publish date, and the top image.
        """
        try:
            # We use Article to fetch and parse the content
            article = Article(url, keep_article_html=False)
            article.download()
            article.parse()
            
            # Explicitly call nlp() to generate the summary
            # newspaper3k's summary is textrank-based, usually yielding 3-5 sentences
            article.nlp()

            summary = article.summary
            
            # If newspaper3k fails to generate a summary but has text, 
            # we manually generate a fallback chunk of the first 300 characters.
            if not summary and article.text:
                fallback = article.text.strip().split('\n')[0]
                summary = fallback[:300] + '...' if len(fallback) > 300 else fallback

            return {
                "success": True,
                "url": url,
                "title": article.title or "Unknown Title",
                "summary": summary,
                "authors": article.authors,
                "publish_date": article.publish_date.isoformat() if article.publish_date else None,
                "top_image": article.top_image or None,
                "domain": article.source_url or None
            }
            
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "url": url,
                "title": None
            }
