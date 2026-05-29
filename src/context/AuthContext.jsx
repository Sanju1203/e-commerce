import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const MOCK_USERS = [
  { id: 1, name: 'Demo User', email: 'demo@shopzen.in', password: 'demo123', avatar: 'DU' },
];

const savedUser = JSON.parse(localStorage.getItem('shopzen_user') || 'null');

export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('shopzen_user', JSON.stringify(user));
    else localStorage.removeItem('shopzen_user');
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // Simulate network
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    setLoading(false);
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (name, email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const newUser = {
      id: Date.now(),
      name,
      email,
      avatar: name.slice(0, 2).toUpperCase(),
    };
    setUser(newUser);
    setLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopzen_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
