import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }

  return context;
}

function AppProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (payload) => {
    setUser({
      name: payload.name || payload.email.split('@')[0],
      email: payload.email,
      role: 'Traveler'
    });
  };

  const signup = (payload) => {
    setUser({
      name: payload.name,
      email: payload.email,
      role: 'Traveler'
    });
  };

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
