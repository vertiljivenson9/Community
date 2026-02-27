import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInWithGoogle: () => Promise<{ error: any }>;
  signUp: (email: string, password: string, fullName: string, birthDate: string) => Promise<{ error: any; user: User | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  calculateAge: (birthDate: string) => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
        // Update last login
        (supabase as any).from('users').update({ last_login: new Date().toISOString() }).eq('id', session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfile(session.user.id);
        // Create or update user profile for OAuth users
        const { data: existingUser } = await (supabase as any)
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (!existingUser) {
          // New OAuth user - create profile
          await (supabase as any).from('users').insert({
            id: session.user.id,
            email: session.user.email,
            full_name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || 'Usuario',
            avatar_url: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
            auth_provider: session.user.app_metadata?.provider || 'google',
            last_login: new Date().toISOString(),
          });
          await fetchProfile(session.user.id);
        } else {
          // Update last login
          await (supabase as any).from('users').update({ 
            last_login: new Date().toISOString(),
            avatar_url: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture || existingUser.avatar_url,
          }).eq('id', session.user.id);
        }
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await (supabase as any)
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    setProfile(data);
  };

  const calculateAge = (birthDate: string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });
    return { error };
  };

  const signUp = async (email: string, password: string, fullName: string, birthDate: string) => {
    // Validate age (16+ required)
    const age = calculateAge(birthDate);
    if (age < 16) {
      return { 
        error: { message: 'Debes tener al menos 16 años para registrarte' }, 
        user: null 
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (!error && data.user) {
      // Create user profile
      await (supabase as any).from('users').insert({
        id: data.user.id,
        email,
        full_name: fullName,
        birth_date: birthDate,
        auth_provider: 'email',
        last_login: new Date().toISOString(),
      });
    }

    return { error, user: data.user };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signIn,
        signInWithGoogle,
        signUp,
        signOut,
        refreshProfile,
        calculateAge,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
