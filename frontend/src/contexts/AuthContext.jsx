import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_BASE = 'http://localhost:5001/api/auth';

const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  // ── Helper: authenticated fetch ──────────────────────────────────────────────
  const authFetch = useCallback(
    async (url, options = {}) => {
      const headers = { 'Content-Type': 'application/json', ...options.headers };
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }
      return fetch(url, { ...options, headers, credentials: 'include' });
    },
    [accessToken],
  );

  // ── Try to restore session on mount via refresh token cookie ─────────────────
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/refresh`, {
          method: 'POST',
          credentials: 'include',
        });

        if (res.ok) {
          const { data } = await res.json();
          setAccessToken(data.accessToken);

          // Fetch user profile with new access token
          const meRes = await fetch(`${API_BASE}/me`, {
            headers: { Authorization: `Bearer ${data.accessToken}` },
            credentials: 'include',
          });

          if (meRes.ok) {
            const meData = await meRes.json();
            setUser(meData.data.user);
          }
        }
      } catch {
        // No valid session — stay logged out
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ── Login ────────────────────────────────────────────────────────────────────
  const login = async ({ email, password }) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });

    const json = await res.json();

    if (!res.ok) {
      throw json;
    }

    setAccessToken(json.data.accessToken);
    setUser(json.data.user);
    return json.data;
  };

  // ── Register ─────────────────────────────────────────────────────────────────
  const register = async ({ name, email, password }) => {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ name, email, password }),
    });

    const json = await res.json();

    if (!res.ok) {
      throw json;
    }

    setAccessToken(json.data.accessToken);
    setUser(json.data.user);
    return json.data;
  };

  // ── Logout ───────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Best-effort; clear local state regardless
    }
    setUser(null);
    setAccessToken(null);
  };

  const value = {
    user,
    accessToken,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    authFetch,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
