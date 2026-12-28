import React, { createContext, useContext, useState } from 'react';
import api, { clearSession, getStoredUserJson, getToken, saveSession } from '../api/client';
import type { ApiEnvelope, AuthResponse, AuthUserView } from '../types';

interface AuthContextValue {
  user: AuthUserView | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthUserView>;
  registerSeeker: (payload: {
    fullName: string;
    email: string;
    mobileNumber: string;
    password: string;
    confirmPassword: string;
    city: string;
    qualification: string;
    skills: string;
  }) => Promise<AuthUserView>;
  logout: () => Promise<void>;
  updateName: (name: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadInitialUser(): AuthUserView | null {
  try {
    if (!getToken()) return null;
    const raw = getStoredUserJson();
    return raw ? (JSON.parse(raw) as AuthUserView) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUserView | null>(() => loadInitialUser());

  const login = async (email: string, password: string): Promise<AuthUserView> => {
    const res = await api.post<ApiEnvelope<AuthResponse>>('/api/auth/login', { email, password });
    const data = res.data.data;
    saveSession(data.accessToken, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const registerSeeker = async (payload: {
    fullName: string;
    email: string;
    mobileNumber: string;
    password: string;
    confirmPassword: string;
    city: string;
    qualification: string;
    skills: string;
  }): Promise<AuthUserView> => {
    const res = await api.post<ApiEnvelope<AuthResponse>>('/api/auth/register', payload);
    const data = res.data.data;
    saveSession(data.accessToken, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch {
      // Stateless logout fallback
    } finally {
      clearSession();
      setUser(null);
    }
  };

  const updateName = (name: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, fullName: name };
      localStorage.setItem('jobbridge_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, registerSeeker, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
