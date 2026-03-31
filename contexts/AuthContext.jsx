'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CONFIG } from '../lib/supabase';

const AuthContext = createContext(null);

function createSupabaseClient() {
  return createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.PUBLISHABLE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [supabase] = useState(() => createSupabaseClient());

  const handleAuthChange = useCallback(async (event, currentSession) => {
    setSession(currentSession);
    if (currentSession?.user) {
      setUser(currentSession.user);
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        handleAuthChange('INIT', currentSession);
      } catch (error) {
        console.error('Error initializing auth:', error);
        setLoading(false);
      }

      const { data: { subscription } } = supabase.auth.onAuthStateChange(handleAuthChange);

      return () => {
        subscription.unsubscribe();
      };
    };

    initAuth();
  }, [supabase, handleAuthChange]);

  const login = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }, [supabase]);

  const signup = useCallback(async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });
    if (error) throw error;
    return data;
  }, [supabase]);

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, [supabase]);

  const value = {
    user,
    session,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    supabase,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
