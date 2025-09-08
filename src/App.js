import './App.css';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import UrlShortener from './components/UrlShortener';
import UrlStatistics from './components/UrlStatistics';
import RedirectPage from './components/RedirectPage';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const handleLogout = () => setLoggedIn(false);

  return (
    <div className="App">
      <h1>URL Shortener App</h1>
      <Routes>
        {!loggedIn && <Route path="/" element={<Login onLogin={() => setLoggedIn(true)} />} />}
        <Route path="/register" element={<Register />} />
        {loggedIn && <Route path="/" element={<UrlShortener onLogout={handleLogout} />} />}
        {loggedIn && <Route path="/statistics" element={<UrlStatistics />} />}
        <Route path="/:code" element={<RedirectPage />} />
      </Routes>
    </div>
  );
}

export default App;
