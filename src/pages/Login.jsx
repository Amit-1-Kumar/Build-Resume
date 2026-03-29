import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { APPLE_PROVIDER, getOAuthProviderLabel } from '../lib/authProviders';
import { useAuth } from '../context/AuthContext';

const EMPTY_LOGIN_FORM = {
  email: '',
  password: '',
};

function isApplePlatform() {
  if (typeof window === 'undefined') {
    return false;
  }

  const platform = window.navigator.userAgentData?.platform || window.navigator.platform || '';
  const userAgent = window.navigator.userAgent || '';
  return /Mac|iPhone|iPad|iPod/i.test(`${platform} ${userAgent}`);
}

function getAuthErrorMessage(error) {
  if (!error) {
    return '';
  }

  if (error.message?.includes('Email not confirmed')) {
    return 'Please confirm your email address before logging in.';
  }

  return error.message || 'Unable to sign in right now. Please try again.';
}

function isInvalidCredentialsError(error) {
  const message = (error?.message || '').toLowerCase();

  return (
    message.includes('invalid login credentials') ||
    message.includes('user not found') ||
    message.includes('invalid credentials')
  );
}

function getOAuthErrorMessage(provider, error) {
  if (error?.message?.includes('disabled for this app')) {
    return error.message;
  }

  if (error?.message?.includes('provider is not enabled')) {
    return `${getOAuthProviderLabel(provider)} sign-in is not enabled in your Supabase project yet. Enable it in Supabase Dashboard > Authentication > Providers and save the provider credentials first.`;
  }

  return getAuthErrorMessage(error);
}

function SocialButton({ label, onClick, busy }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: busy ? 1 : 1.02 }}
      whileTap={{ scale: busy ? 1 : 0.98 }}
      disabled={busy}
      onClick={onClick}
      style={{
        padding: '12px',
        background: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        cursor: busy ? 'not-allowed' : 'pointer',
        fontWeight: 600,
        fontSize: '0.85rem',
        color: '#0F2F2F',
        transition: 'all 150ms ease-in-out',
        opacity: busy ? 0.65 : 1,
      }}
    >
      {busy ? 'Redirecting...' : label}
    </motion.button>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const {
    enabledOAuthProviders,
    isAuthenticated,
    isConfigured,
    loading,
    signInWithOAuth,
    signInWithPassword,
  } = useAuth();
  const [formData, setFormData] = useState(EMPTY_LOGIN_FORM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [oauthProvider, setOauthProvider] = useState('');
  const signupRedirectTimerRef = useRef(null);

  const showAppleButton = useMemo(() => isApplePlatform(), []);
  const visibleOAuthProviders = enabledOAuthProviders.filter(
    (provider) => provider !== APPLE_PROVIDER || showAppleButton
  );

  useEffect(
    () => () => {
      if (signupRedirectTimerRef.current) {
        clearTimeout(signupRedirectTimerRef.current);
      }
    },
    []
  );

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/builder', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  const handleChange = (event) => {
    const { value, dataset } = event.target;
    const field = dataset.field;

    if (!field) {
      return;
    }

    if (signupRedirectTimerRef.current) {
      clearTimeout(signupRedirectTimerRef.current);
      signupRedirectTimerRef.current = null;
    }

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await signInWithPassword(formData);
      navigate('/builder', { replace: true });
    } catch (authError) {
      if (isInvalidCredentialsError(authError)) {
        setError('No account found with these credentials. Redirecting to signup...');
        signupRedirectTimerRef.current = setTimeout(() => {
          navigate('/signup', { replace: true });
        }, 1200);
        return;
      }

      setError(getAuthErrorMessage(authError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOAuthLogin = async (provider) => {
    setOauthProvider(provider);
    setError('');

    try {
      await signInWithOAuth(provider);
    } catch (authError) {
      setError(getOAuthErrorMessage(provider, authError));
      setOauthProvider('');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #134E4A 0%, #0F766E 50%, #042F2E 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 0,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              lineHeight: 1.3,
              marginBottom: '16px',
              color: '#FFFFFF',
            }}
          >
            Welcome back to your intelligent workspace.
          </h1>
          <p
            style={{
              fontSize: '1rem',
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: 1.8,
              maxWidth: '420px',
              marginBottom: '32px',
            }}
          >
            Sign in with your email and password or continue with the social providers enabled for this app.
          </p>
          <div
            style={{
              width: '60px',
              height: '4px',
              background: '#5EEAD4',
              borderRadius: '9999px',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            padding: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              width: '100%',
              maxWidth: '440px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
            }}
          >
            <div style={{ marginBottom: '32px' }}>
              <h2
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: '#0F2F2F',
                  marginBottom: '8px',
                }}
              >
                Sign In
              </h2>
              <p style={{ color: '#666', fontSize: '0.95rem', margin: 0 }}>
                Don&apos;t have an account?{' '}
                <Link
                  to="/signup"
                  style={{
                    color: '#1a6b6b',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Create an account
                </Link>
              </p>
            </div>

            {!isConfigured ? (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: '#fff6db',
                  color: '#7a5d00',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                }}
              >
                Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to enable authentication.
              </div>
            ) : null}

            {error ? (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: '#ffe7e7',
                  color: '#b42318',
                  fontSize: '0.85rem',
                }}
              >
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} autoComplete="off" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'none' }} aria-hidden="true">
                <input type="text" name="auth_username" autoComplete="username" tabIndex={-1} />
                <input type="password" name="auth_password" autoComplete="current-password" tabIndex={-1} />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label
                  htmlFor="login-email"
                  style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: '#0F2F2F',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  name="login_identifier"
                  data-field="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  required
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid #e0e0e0',
                    background: '#f5f5f5',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label
                  htmlFor="login-password"
                  style={{
                    display: 'block',
                    marginBottom: '8px',
                    color: '#0F2F2F',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  name="login_secret"
                  data-field="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="new-password"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid #e0e0e0',
                    background: '#f5f5f5',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <motion.div whileHover={{ scale: submitting ? 1 : 1.02 }} whileTap={{ scale: submitting ? 1 : 0.98 }}>
                <button
                  type="submit"
                  disabled={submitting || !isConfigured}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: '#1a6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: submitting || !isConfigured ? 'not-allowed' : 'pointer',
                    opacity: submitting || !isConfigured ? 0.7 : 1,
                  }}
                >
                  {submitting ? 'Signing in...' : 'Log In'}
                </button>
              </motion.div>
            </form>

            {visibleOAuthProviders.length ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <div style={{ flex: 1, height: '1px', background: '#e0e0e0' }} />
                  <span style={{ color: '#999', margin: '0 12px', fontSize: '0.85rem' }}>
                    OR CONTINUE WITH
                  </span>
                  <div style={{ flex: 1, height: '1px', background: '#e0e0e0' }} />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${visibleOAuthProviders.length}, minmax(0, 1fr))`,
                    gap: '12px',
                  }}
                >
                  {visibleOAuthProviders.map((provider) => (
                    <SocialButton
                      key={provider}
                      label={getOAuthProviderLabel(provider)}
                      busy={oauthProvider === provider}
                      onClick={() => handleOAuthLogin(provider)}
                    />
                  ))}
                </div>
              </>
            ) : null}

            <p
              style={{
                fontSize: '0.75rem',
                color: '#999',
                textAlign: 'center',
                marginTop: '16px',
              }}
            >
              By logging in, you agree to our Terms of Service and Privacy Policy.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          background: 'white',
          borderTop: '1px solid #ddd',
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <p style={{ color: '#000', fontSize: '0.85rem', margin: 0 }}>
          Resume Builder
        </p>
        <div style={{ display: 'flex', gap: '32px' }}>
          <Link to="/" style={{ color: '#000', textDecoration: 'none', fontSize: '0.85rem' }}>
            Home
          </Link>
          <Link to="/signup" style={{ color: '#000', textDecoration: 'none', fontSize: '0.85rem' }}>
            Create Account
          </Link>
        </div>
        <p style={{ color: '#000', fontSize: '0.85rem', margin: 0 }}>
          Copyright 2026 Resume Builder
        </p>
      </motion.div>
    </div>
  );
}
