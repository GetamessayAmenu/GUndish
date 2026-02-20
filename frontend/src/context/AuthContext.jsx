import { createContext, useContext, useState, useEffect } from 'react';
import { getUser, isAuthenticated, saveAuth, clearAuth } from '../utils/auth';
import { useCurrentUser } from '../hooks/useUser';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  
  // Fetch current user from backend if token exists
  const { data: currentUser, isLoading: isLoadingUser, error: userError } = useCurrentUser();

  useEffect(() => {
    // On mount, check localStorage first for immediate UI
    if (isAuthenticated()) {
      const savedUser = getUser();
      setUser(savedUser);
    }
    setInitialLoading(false);
  }, []);

  useEffect(() => {
    // When backend user data is fetched, update state
    if (currentUser) {
      setUser(currentUser);
      // Update localStorage with fresh data
      const token = localStorage.getItem('token');
      if (token) {
        localStorage.setItem('user', JSON.stringify(currentUser));
      }
    } else if (userError && userError.response?.status === 401) {
      // JWT is invalid, clear auth
      clearAuth();
      setUser(null);
    }
  }, [currentUser, userError]);

  const login = (token, userData) => {
    saveAuth(token, userData);
    // Set user immediately for UI, backend will refetch full profile
    setUser(userData);
    // Note: useCurrentUser will automatically refetch now that token exists
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  const loading = initialLoading || (isAuthenticated() && isLoadingUser);

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user && isAuthenticated(),
    isSeller: user?.role === 'user', // All authenticated users can create listings now
    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator',
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
