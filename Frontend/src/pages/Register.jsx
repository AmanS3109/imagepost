import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUsernameChange = (e) => {
    // Instagram-style: only allow lowercase, numbers, dots, underscores
    const value = e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, '');
    setUsername(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isValid = username.length >= 3 && email.length > 0 && password.length >= 6;

  return (
    <div className="auth-page" id="register-page">
      <div className="auth-card">
        <h1 className="auth-logo">ImagePost</h1>
        <p className="auth-tagline">
          Sign up to see photos and videos from your friends.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="auth-input"
            placeholder="Username"
            value={username}
            onChange={handleUsernameChange}
            id="register-username"
            autoComplete="username"
            maxLength={30}
          />
          <input
            type="email"
            className="auth-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="register-email"
            autoComplete="email"
          />
          <input
            type="password"
            className="auth-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="register-password"
            autoComplete="new-password"
          />

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={!isValid || isLoading}
            id="register-submit"
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Signing up...
              </>
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        <p className="auth-terms">
          By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
        </p>
      </div>

      <div className="auth-card auth-switch">
        <p>
          Have an account?{' '}
          <Link to="/login" className="auth-link" id="go-to-login">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
