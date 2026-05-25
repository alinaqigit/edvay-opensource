'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { createClient, type SupabaseClient, type User, type Session } from '@supabase/supabase-js';
import { SUPABASE_CONFIG } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ user: User | null; session: Session | null }>;
  signup: (email: string, password: string) => Promise<{ user: User | null; session: Session | null }>;
  logout: () => Promise<void>;
  supabase: SupabaseClient | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

function createSupabaseClient(): SupabaseClient | null {
  if (!SUPABASE_CONFIG.URL || !SUPABASE_CONFIG.PUBLISHABLE_KEY) {
    return null;
  }
  return createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.PUBLISHABLE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupabase(createSupabaseClient());
  }, []);

  useEffect(() => {
    if (!supabase) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
      return;
    }

    const handleAuthChange = (event: string, currentSession: Session | null) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);
    };

    const initAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const session = data.session ?? null;

        if (!session) {
          handleAuthChange('INIT', null);
        } else {
          const { data: userData, error: userError } = await supabase.auth.getUser();
          if (userError || !userData.user) {
            await supabase.auth.signOut();
            handleAuthChange('INIT', null);
          } else {
            handleAuthChange('INIT', session);
          }
        }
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
  }, [supabase]);

  const login = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error('Auth not configured');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }, [supabase]);

  const signup = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error('Auth not configured');
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    return data;
  }, [supabase]);

  const logout = useCallback(async () => {
    if (!supabase) throw new Error('Auth not configured');
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, [supabase]);

  const value: AuthContextType = {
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
