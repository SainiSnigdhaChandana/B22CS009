import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function UrlShortener({ onLogout, currentUser }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [validity, setValidity] = useState(10);
  const navigate = useNavigate();

  const generateShortUrl = e => {
    e.preventDefault();
    if (!originalUrl) return setError('Original URL is required.');
    if (!originalUrl.startsWith('http')) return setError('URL must start with http:// or https://');
    if (customCode.includes(' ')) return setError('Custom code cannot have spaces.');

    setError('');
    const code = customCode || Math.random().toString(36).substring(2, 8);

    const allUrls = JSON.parse(localStorage.getItem('urlMap')) || {};
    const userUrls = allUrls[currentUser] || {};
    userUrls[code] = originalUrl;
    allUrls[currentUser] = userUrls;
    localStorage.setItem('urlMap', JSON.stringify(allUrls));

    setShortUrl(code);
  };

  return (
    <div className="form-box">
      <h2>URL Shortener</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={generateShortUrl}>
        <input placeholder="Original URL" value={originalUrl} onChange={e => setOriginalUrl(e.target.value)} /><br/>
        <input placeholder="Custom code (optional)" value={customCode} onChange={e => setCustomCode(e.target.value)} /><br/>
        <input type="number" placeholder="Validity (minutes)" min={1} max={2000} value={validity} onChange={e => setValidity(e.target.value)} /><br/>
        <button type="submit">Generate</button>
      </form>
      {shortUrl && (
        <p>Short URL: <Link to={`/${shortUrl}`}>{`${window.location.origin}/${shortUrl}`}</Link></p>
      )}
      <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
        <Link to="/statistics"><button>View Statistics</button></Link>
        <button onClick={() => { onLogout(); navigate('/'); }}>Logout</button>
      </div>
    </div>
  );
}

export default UrlShortener;
