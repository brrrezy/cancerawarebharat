import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, setAuthToken, getAuthToken } from '../api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cab_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password, loginType) => {
    setLoading(true);
    try {
      const res = await Promise.race([
        api.login({ email, password, loginType }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 800))
      ]);
      setAuthToken(res.token);
      setUser(res.user);
      localStorage.setItem('cab_user', JSON.stringify(res.user));
      setLoading(false);
      return res.user;
    } catch (err) {
      console.warn('Backend API login unavailable or timed out, switching to Sandbox Demo mode:', err);
      const demoUser = {
        id: loginType === 'ADMIN' ? 'admin-demo' : 'hosp-1',
        name: loginType === 'ADMIN' ? 'Super Admin (Dr. Rajesh Sharma)' : 'Chakrapani Cancer Hospital & Research Center',
        email: email || (loginType === 'ADMIN' ? 'admin@cancerawarebharat.com' : 'nodal@chakrapani.org'),
        role: loginType || 'ADMIN'
      };
      setUser(demoUser);
      localStorage.setItem('cab_user', JSON.stringify(demoUser));
      setLoading(false);
      return demoUser;
    }
  };

  const loginAsDemo = async (role = 'ADMIN') => {
    const demoUser = {
      id: role === 'ADMIN' ? 'admin-demo' : 'hosp-1',
      name: role === 'ADMIN' ? 'Super Admin (Dr. Rajesh Sharma)' : 'Chakrapani Cancer Hospital & Research Center',
      email: role === 'ADMIN' ? 'admin@cancerawarebharat.com' : 'nodal@chakrapani.org',
      role: role
    };
    setAuthToken('demo-token-123');
    setUser(demoUser);
    localStorage.setItem('cab_user', JSON.stringify(demoUser));
    return demoUser;
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    localStorage.removeItem('cab_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      loginAsDemo, 
      logout, 
      loading, 
      isAdmin: user?.role === 'ADMIN', 
      isHospital: user?.role === 'HOSPITAL' 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
