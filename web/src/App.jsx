import { useState, useEffect } from 'react';
import { Newspaper, Send, AlertCircle, RefreshCw, FileText, CheckCircle2 } from 'lucide-react';
import { getBrowserLanguage, t } from './i18n';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
  const [lang, setLang] = useState(getBrowserLanguage());
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('news_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('finflow_lang', newLang);
  };

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError(t(lang, 'errorInvalidUrl'));
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/summarize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      if (!response.ok) {
        throw new Error('API Error');
      }

      const data = await response.json();
      setResult(data);
      
      // Update history
      const newHistory = [data, ...history.filter(h => h.url !== data.url)].slice(0, 5);
      setHistory(newHistory);
      localStorage.setItem('news_history', JSON.stringify(newHistory));
      
    } catch (err) {
      console.error(err);
      setError(t(lang, 'errorApi'));
    } finally {
      setLoading(false);
    }
  };

  const loadFromHistory = (historyItem) => {
    setResult(historyItem);
    setUrl(historyItem.url);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Navbar with Language Toggle */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 5%', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.25rem' }}>
          <div style={{ background: 'var(--accent-gradient)', padding: '0.5rem', borderRadius: '12px' }}>
            <Newspaper size={24} color="#fff" />
          </div>
          <span>News<span style={{ color: 'var(--accent-primary)' }}>Sum</span></span>
        </div>
        
        <select 
          value={lang} 
          onChange={(e) => changeLang(e.target.value)}
          className="btn-secondary"
          style={{ appearance: 'none', paddingRight: '2.5rem', backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.7rem center', backgroundSize: '1em' }}
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
          <option value="pt">Português</option>
          <option value="zh">中文</option>
          <option value="ja">日本語</option>
        </select>
      </nav>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 5%' }}>
        
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
             {t(lang, 'appTitle')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', fontWeight: 300 }}>
            {t(lang, 'tagline')}
          </p>
        </div>

        {/* URL Input Form */}
        <form onSubmit={handleSummarize} className="glass-panel" style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
          <input 
            type="url" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t(lang, 'inputPlaceholder')}
            required
            style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '1rem', fontSize: '1.1rem', outline: 'none' }}
          />
          <button type="submit" className="btn-primary" disabled={loading || !url}>
            {loading ? <RefreshCw className="spin" size={20} /> : <Send size={20} />}
            <span style={{ display: 'none' }} className="sm-show">{loading ? t(lang, 'summarizingBtn') : t(lang, 'summarizeBtn')}</span>
          </button>
        </form>

        {/* Global style for rotate animation */}
        <style dangerouslySetInnerHTML={{__html: `
          .spin { animation: spin 2s linear infinite; }
          @keyframes spin { 100% { transform: rotate(360deg); } }
          @media (min-width: 640px) { .sm-show { display: inline !important; } }
          .summary-card p { margin-bottom: 1rem; }
        `}} />

        {/* Error Alert */}
        {error && (
          <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--error)', display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
            <AlertCircle color="var(--error)" size={24} />
            <p style={{ color: '#fed7d7' }}>{error}</p>
          </div>
        )}

        {/* Summary Result */}
        {result && (
          <div className="glass-panel summary-card" style={{ padding: '2.5rem', marginBottom: '3rem', position: 'relative' }}>
            {/* Source domain badge */}
            {result.domain && (
              <a href={result.url} target="_blank" rel="noopener noreferrer" 
                 style={{ position: 'absolute', top: '-12px', right: '24px', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', padding: '4px 12px', borderRadius: '100px', fontSize: '0.85rem', textDecoration: 'none', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500, transition: 'all 0.2s' }}
                 onMouseOver={(e) => e.currentTarget.style.background = 'var(--accent-primary)'}
                 onMouseOut={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
              >
                <CheckCircle2 size={14} />
                {new URL(result.domain).hostname.replace('www.', '')}
              </a>
            )}

            {result.top_image && (
              <img src={result.top_image} alt="Article Header" style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '8px', marginBottom: '2rem' }} />
            )}

            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'white' }}>{result.title}</h2>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {result.authors && result.authors.length > 0 && (
                <span><strong>{t(lang, 'authors')}:</strong> {result.authors.join(', ')}</span>
              )}
              {result.publish_date && (
                <span><strong>{t(lang, 'published')}:</strong> {new Date(result.publish_date).toLocaleDateString(lang)}</span>
              )}
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-primary)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-primary)', fontSize: '1.1rem' }}>
                <FileText size={20} /> {t(lang, 'summaryTitle')}
              </h3>
              <div style={{ fontSize: '1.1rem', color: '#f1f5f9', whiteSpace: 'pre-line' }}>
                {result.summary}
              </div>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <a href={result.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-hover)', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                {t(lang, 'sourceReadMore')} &rarr;
              </a>
            </div>
          </div>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <section style={{ marginTop: '4rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
               {t(lang, 'recentSummaries')}
            </h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {history.map((item, idx) => (
                <div key={idx} onClick={() => loadFromHistory(item)} className="glass-panel" style={{ padding: '1.25rem', cursor: 'pointer', transition: 'transform 0.2s', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   {item.top_image ? (
                     <img src={item.top_image} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }} alt="" />
                   ) : (
                     <div style={{ width: '64px', height: '64px', background: 'var(--bg-tertiary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Newspaper color="var(--text-muted)" /></div>
                   )}
                   <div style={{ flex: 1, overflow: 'hidden' }}>
                     <h4 style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: '0.25rem' }}>{item.title}</h4>
                     <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.domain ? new URL(item.domain).hostname : item.url}</p>
                   </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
