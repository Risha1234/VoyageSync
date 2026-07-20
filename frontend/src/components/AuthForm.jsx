import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

function AuthForm({ mode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // ── client-side validation ──────────────────────────────────────────────
    if (!formData.email.includes('@') || formData.password.length < 6) {
      setError('Please enter a valid email and a password with at least 6 characters.');
      return;
    }

    if (mode === 'signup' && !formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login({ email: formData.email, password: formData.password });
      } else {
        await register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
      }

      // Redirect to dashboard on success
      navigate('/dashboard');
    } catch (err) {
      // Show server-side validation errors or the generic message
      if (err.errors && err.errors.length > 0) {
        setError(err.errors.map((e) => e.msg || e.message).join(' '));
      } else {
        setError(err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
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
          <p>
            {mode === 'login'
              ? 'Continue planning your next escape.'
              : 'Join travelers discovering beautiful destinations.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <label>
              Full name
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Avery Brooks"
                disabled={loading}
              />
            </label>
          )}

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              disabled={loading}
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              disabled={loading}
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button className="button auth-submit" type="submit" disabled={loading}>
            {loading
              ? 'Please wait…'
              : mode === 'login'
                ? 'Continue'
                : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <Link to="/signup">Sign up</Link>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Link to="/login">Log in</Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default AuthForm;
