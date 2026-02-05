
import React, { useState, useCallback, useMemo } from 'react';
import { User, Role } from './types';
import { MOCK_USERS } from './constants';
import AppLayout from './components/layout/AppLayout';
import AuthPage from './pages/AuthPage';

export const AuthContext = React.createContext<{
  user: User | null;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}>({
  user: null,
  login: () => false,
  logout: () => {},
});

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    // For development, auto-login as an admin user.
    return MOCK_USERS.find(u => u.role === Role.ADMIN) || null;
  });

  const login = useCallback((email: string, pass: string): boolean => {
    const user = MOCK_USERS.find(u => u.email === email && u.password === pass);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const switchUserRole = useCallback(() => {
    setCurrentUser(currentUser => {
        if (!currentUser) return null;

        if (currentUser.role === Role.ADMIN) {
            // Switch to the first regular user
            return MOCK_USERS.find(u => u.role === Role.USER) || null;
        } else {
            // Switch back to the admin user
            return MOCK_USERS.find(u => u.role === Role.ADMIN) || null;
        }
    });
  }, []);

  const authContextValue = useMemo(() => ({
    user: currentUser,
    login,
    logout
  }), [currentUser, login, logout]);

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="min-h-screen bg-slate-900 font-sans">
        {currentUser ? <AppLayout user={currentUser} logout={logout} switchUserRole={switchUserRole} /> : <AuthPage login={login} />}
      </div>
    </AuthContext.Provider>
  );
};

export default App;
