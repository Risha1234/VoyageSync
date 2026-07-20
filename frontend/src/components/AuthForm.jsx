import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

function AuthForm({ mode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, signup } = useApp();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.email.includes('@') || formData.password.length < 6) {
      setError('Please enter a valid email and a password with at least 6 characters.');
      return;
    }

    if (mode === 'signup' && !formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    setError('');

    try {
      if (mode === 'login') {
        await login({ email: formData.email, password: formData.password });
      } else {
        await signup({ name: formData.name, email: formData.email, password: formData.password });
      }
      navigate('/planner');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    }
  };

  return (
    <div className="auth-shell">
      <Link className="back-link" to="/">
        ← Back to home
      </Link>
      <div className="auth-card">
        <div className="auth-header">
          <p className="eyebrow">VoyageSync access</p>
          <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
          <p>{mode === 'login' ? 'Continue planning your next escape.' : 'Join travelers discovering beautiful destinations.'}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <label>
              Full name
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Avery Brooks" />
            </label>
          )}

          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
          </label>

          <label>
            Password
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Minimum 6 characters" />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button className="button auth-submit" type="submit">
            {mode === 'login' ? 'Continue' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthForm;
