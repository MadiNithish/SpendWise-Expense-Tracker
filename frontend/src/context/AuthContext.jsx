
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore existing login session
  useEffect(() => {
    const token = localStorage.getItem('spendwise_token');

    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/me')
      .then(({ data }) => {
        setUser(data.user);
      })
      .catch(() => {
        localStorage.removeItem('spendwise_token');
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });

  }, []);

  // Login authentication
  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);

    localStorage.setItem('spendwise_token', data.token);

    setUser(data.user);

    return data.user;
  };

  // Register without automatically logging in
  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);

    return data.user;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('spendwise_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
