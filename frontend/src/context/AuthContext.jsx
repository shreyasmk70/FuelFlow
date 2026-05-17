import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  // Restore from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('petrolpump_admin');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setIsAdmin(true);
        setAdminEmail(data.email);
      } catch {}
    }
  }, []);

  const login = (email) => {
    setIsAdmin(true);
    setAdminEmail(email);
    sessionStorage.setItem('petrolpump_admin', JSON.stringify({ email }));
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminEmail('');
    sessionStorage.removeItem('petrolpump_admin');
  };

  return (
    <AuthContext.Provider value={{ isAdmin, adminEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
