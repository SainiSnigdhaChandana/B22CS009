import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Fill all the fields properly.');
      return;
    }

    if (!email.includes('@')) {
      setError('Email format is invalid.');
      return;
    }

    // Save users in localStorage
    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[email]) {
      setError('User already exists.');
      return;
    }
    users[email] = password;
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please login.');
    navigate('/'); // go to login page
  };

  return (
    <div className="form-box">
      <h2>Register</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        /><br/>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        /><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
