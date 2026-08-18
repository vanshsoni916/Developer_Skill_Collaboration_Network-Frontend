import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [email, setEmail] = useState(localStorage.getItem('email'));

  function login(newEmail) {
    localStorage.setItem('email', newEmail);
    setEmail(newEmail);
  }

  function logout() {
    localStorage.removeItem('email');
    setEmail(null);
    api.post('/auth/logout').catch(() => {});
  }

  const value = {email, isLoggedIn: !!email, login, logout};

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}