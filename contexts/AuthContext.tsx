"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import {
  type SupabaseClient,
  type User,
  type Session,
} from "@supabase/supabase-js";
import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_CONFIG } from "../lib/supabase";

interface PupilRecord {
  id: string;
  user_id: string;
  name?: string | null;
  age: number | null;
  grade: string;
  fav_subjects?: string[] | null;
  struggles?: string[] | null;
  learning_style?: string | null;
  school_id: string;
  school_name: string;
  school_city: string;
  current_step: number;
  is_complete: boolean;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAuthenticated: boolean;
  pendingAuthUser: User | null;
  pendingEmailConfirmation: boolean;
  login: (
    email: string,
    password: string,
  ) => Promise<{ user: User | null; session: Session | null }>;
  signup: (
    email: string,
    password: string,
  ) => Promise<{ user: User | null; session: Session | null }>;
  logout: () => Promise<void>;
  supabase: SupabaseClient | null;
  pupil: PupilRecord | null;
  pupilLoading: boolean;
  refreshPupil: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function createSupabaseClient(): SupabaseClient | null {
  if (!SUPABASE_CONFIG.URL || !SUPABASE_CONFIG.PUBLISHABLE_KEY) {
    return null;
  }
  return createBrowserClient(
    SUPABASE_CONFIG.URL,
    SUPABASE_CONFIG.PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    },
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [pupil, setPupil] = useState<PupilRecord | null>(null);
  const [pupilLoading, setPupilLoading] = useState(false);
  const [pendingAuthUser, setPendingAuthUser] = useState<User | null>(null);
  const [pendingEmailConfirmation, setPendingEmailConfirmation] =
    useState(false);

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

    const handleAuthChange = (
      event: string,
      currentSession: Session | null,
    ) => {
      const authUser = currentSession?.user ?? null;

      setSession(currentSession);
      setUser(authUser);
      setLoading(false);

      if (authUser) {
        const confirmed = !!(
          authUser.email_confirmed_at || authUser.confirmed_at
        );
        setPendingEmailConfirmation(!confirmed);
        setPendingAuthUser(null);
      } else if (event === "SIGNED_OUT") {
        setPendingEmailConfirmation(false);
        setPendingAuthUser(null);
      }
    };

    const initAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const session = data.session ?? null;

        if (!session) {
          handleAuthChange("INIT", null);
        } else {
          const { data: userData, error: userError } =
            await supabase.auth.getUser();
          if (userError || !userData.user) {
            await supabase.auth.signOut();
            handleAuthChange("INIT", null);
          } else {
            handleAuthChange("INIT", session);
          }
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        setLoading(false);
      }

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(handleAuthChange);

      return () => {
        subscription.unsubscribe();
      };
    };

    initAuth();
  }, [supabase]);

  const refreshPupil = useCallback(async () => {
    if (!supabase || !user) {
      setPupil(null);
      setPupilLoading(false);
      return;
    }

    setPupilLoading(true);
    const { data, error } = await supabase
      .from("pupil")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Error loading pupil data:", error.message);
      setPupil(null);
      setPupilLoading(false);
      return;
    }

    setPupil(data ?? null);
    setPupilLoading(false);
  }, [supabase, user]);

  useEffect(() => {
    if (!supabase) return;

    if (!user) {
      setPupil(null);
      setPupilLoading(false);
      return;
    }

    refreshPupil();
  }, [refreshPupil, supabase, user]);

  const login = useCallback(
    async (email: string, password: string) => {
      if (!supabase) throw new Error("Auth not configured");
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      const confirmed = !!(
        data.user?.email_confirmed_at || data.user?.confirmed_at
      );
      const hasSession = !!data.session;
      setPendingEmailConfirmation(!confirmed || !hasSession);
      setPendingAuthUser(data.user ?? null);

      return data;
    },
    [supabase],
  );

  const signup = useCallback(
    async (email: string, password: string) => {
      if (!supabase) throw new Error("Auth not configured");
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;

      const confirmed = !!(
        data.user?.email_confirmed_at || data.user?.confirmed_at
      );
      const hasSession = !!data.session;
      setPendingEmailConfirmation(!confirmed || !hasSession);
      setPendingAuthUser(data.user ?? null);

      return data;
    },
    [supabase],
  );

  const logout = useCallback(async () => {
    if (!supabase) throw new Error("Auth not configured");
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setPendingEmailConfirmation(false);
    setPendingAuthUser(null);
  }, [supabase]);

  const value: AuthContextType = {
    user,
    session,
    loading,
    isAuthenticated: !!user,
    pendingAuthUser,
    pendingEmailConfirmation,
    login,
    signup,
    logout,
    supabase,
    pupil,
    pupilLoading,
    refreshPupil,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
