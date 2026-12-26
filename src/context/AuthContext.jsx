import { createContext, useContext, useState, useEffect } from 'react';

const AUTH_CTX_KEY = 'propshare_auth';

export const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(AUTH_CTX_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem(AUTH_CTX_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = (token, profile) => {
    localStorage.setItem('propshare_token', token);
    localStorage.setItem(AUTH_CTX_KEY, JSON.stringify(profile));
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('propshare_token');
    localStorage.removeItem(AUTH_CTX_KEY);
    setUser(null);
  };

  const value = { user, loading, login, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
