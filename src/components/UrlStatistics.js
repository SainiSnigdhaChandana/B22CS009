import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function UrlStatistics({ currentUser }) {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const allUrls = JSON.parse(localStorage.getItem('urlMap')) || {};
    const userUrls = allUrls[currentUser] || {};
    setUrls(Object.entries(userUrls).map(([code, url]) => ({ code, url })));
  }, [currentUser]);

  return (
    <div className="form-box">
      <h2>URL Statistics</h2>
      {urls.length === 0 ? <p>No URLs shortened yet.</p> : (
        <table border="1" cellPadding="5" style={{ margin: '0 auto', textAlign: 'center' }}>
          <thead><tr><th>Code</th><th>Original URL</th><th>Short URL</th></tr></thead>
          <tbody>
            {urls.map(({ code, url }) => (
              <tr key={code}>
                <td>{code}</td>
                <td>{url}</td>
                <td><Link to={`/${code}`}>{`${window.location.origin}/${code}`}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 20 }}>
        <Link to="/"><button>Back to Shortener</button></Link>
      </div>
    </div>
  );
}

export default UrlStatistics;
