import { createContext, useContext, useEffect, useState } from 'react';
import { getEnabledOAuthProviders, getOAuthProviderLabel, isOAuthProviderEnabled } from '../lib/authProviders';
import { getMissingSupabaseConfigMessage, isSupabaseConfigured, supabase } from '../lib/supabase';

const AuthContext = createContext(null);

function toTitleCase(value) {
  return value
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getFallbackNameFromEmail(email) {
  if (!email || !email.includes('@')) {
    return 'Professional User';
  }

  const localPart = email.split('@')[0];
  const cleaned = localPart.replace(/[._-]+/g, ' ').replace(/[^a-zA-Z0-9 ]/g, ' ').trim();
  return cleaned ? toTitleCase(cleaned) : 'Professional User';
}

function formatProfessionalName(name, email) {
  const cleanedName = (name || '').replace(/\s+/g, ' ').trim();
  if (!cleanedName) {
    return getFallbackNameFromEmail(email);
  }

  return toTitleCase(cleanedName);
}

function getInitials(name) {
  const parts = (name || '').split(' ').filter(Boolean);
  if (!parts.length) {
    return 'PU';
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function normalizeUser(user) {
  if (!user) {
    return null;
  }

  const metadata = user.user_metadata ?? {};
  const email = user.email ?? '';
  const rawName =
    metadata.full_name ??
    metadata.name ??
    metadata.display_name ??
    [metadata.first_name, metadata.last_name].filter(Boolean).join(' ');
  const professionalName = formatProfessionalName(rawName, email);

  return {
    id: user.id,
    email,
    name: professionalName,
    displayName: professionalName,
    initials: getInitials(professionalName),
    avatarUrl: metadata.avatar_url ?? metadata.picture ?? '',
  };
}

function createMissingConfigError() {
  return new Error(getMissingSupabaseConfigMessage());
}

function createDisabledProviderError(provider) {
  return new Error(
    `${getOAuthProviderLabel(provider)} auth is disabled for this app. Enable the provider in Supabase and set the matching Vite auth flag before using it.`
  );
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return undefined;
    }

    let isMounted = true;

    const syncSession = (nextSession) => {
      if (!isMounted) {
        return;
      }

      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setProfile(normalizeUser(nextSession?.user ?? null));
      setLoading(false);
    };

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          throw error;
        }

        syncSession(data.session);
      })
      .catch(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      syncSession(nextSession);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithPassword = async ({ email, password }) => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      throw error;
    }

    return data;
  };

  const reauthenticateWithPassword = async ({ email, password }) => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    const targetEmail = email || user?.email;
    if (!targetEmail) {
      throw new Error('Email is required to re-authenticate.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: targetEmail,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  };

  const updatePassword = async (newPassword) => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw error;
    }

    return data;
  };

  const changePasswordWithReauth = async ({ email, currentPassword, newPassword }) => {
    await reauthenticateWithPassword({
      email,
      password: currentPassword,
    });

    return updatePassword(newPassword);
  };

  const signUpWithPassword = async ({ email, password, name }) => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          display_name: name,
        },
      },
    });

    if (error) {
      throw error;
    }

    return data;
  };

  const signInWithOAuth = async (provider) => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    if (!isOAuthProviderEnabled(provider)) {
      throw createDisabledProviderError(provider);
    }

    const options = {
      redirectTo: `${window.location.origin}/builder`,
    };

    if (provider === 'google') {
      options.queryParams = {
        access_type: 'offline',
        prompt: 'select_account',
      };
    }

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options,
    });

    if (error) {
      throw error;
    }

    return data;
  };

  const signOut = async () => {
    if (!supabase) {
      throw createMissingConfigError();
    }

    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  };

  const value = {
    session,
    user,
    profile,
    isAuthenticated: Boolean(session?.user),
    loading,
    isConfigured: isSupabaseConfigured,
    enabledOAuthProviders: getEnabledOAuthProviders(),
    isOAuthProviderEnabled,
    signInWithPassword,
    reauthenticateWithPassword,
    updatePassword,
    changePasswordWithReauth,
    signUpWithPassword,
    signInWithOAuth,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
