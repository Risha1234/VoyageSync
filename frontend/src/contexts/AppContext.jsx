import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const MOCK_USER = {
  name: 'Demo Traveler',
  email: 'demo@voyagesync.com',
  role: 'Traveler'
};

function buildUser(payload, fallbackName = 'Traveler') {
  const email = payload?.email || '';

  return {
    name: payload?.name || email.split('@')[0] || fallbackName,
    email,
    role: 'Traveler'
  };
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }

  return context;
}

function AppProvider({ children }) {
  const [user, setUser] = useState(() => ({ ...MOCK_USER }));

  const login = (payload) => {
    setUser(buildUser(payload, 'Demo Traveler'));
  };

  const signup = (payload) => {
    setUser(buildUser(payload, payload?.name || 'New Traveler'));
  };

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
