import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function RedirectPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const allUrls = JSON.parse(localStorage.getItem('urlMap')) || {};
    let redirectUrl = null;

    // Check all users for this short code
    for (const user in allUrls) {
      if (allUrls[user][code]) {
        redirectUrl = allUrls[user][code];
        break;
      }
    }

    if (redirectUrl) {
      window.open(redirectUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('Short URL does not exist!');
    }

    // Always navigate back to main page
    navigate('/');
  }, [code, navigate]);

  return (
    <div className="form-box">
      <h2>Redirecting...</h2>
      <p>If nothing happens, the shortcode may be invalid.</p>
    </div>
  );
}

export default RedirectPage;
