import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { APPLE_PROVIDER, getOAuthProviderLabel } from '../lib/authProviders';
import { theme } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const EMPTY_SIGNUP_FORM = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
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
  return error?.message || 'Unable to create your account right now. Please try again.';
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
        padding: `${theme.spacing.sm}`,
        background: 'white',
        border: '1px solid #ddd',
        borderRadius: theme.borderRadius.md,
        cursor: busy ? 'not-allowed' : 'pointer',
        fontWeight: 600,
        fontSize: '0.75rem',
        color: '#333',
        transition: `all ${theme.transitions.fast}`,
        opacity: busy ? 0.65 : 1,
      }}
    >
      {busy ? 'Redirecting...' : label}
    </motion.button>
  );
}

export default function Signup() {
  const navigate = useNavigate();
  const {
    enabledOAuthProviders,
    isAuthenticated,
    isConfigured,
    loading,
    signInWithOAuth,
    signUpWithPassword,
  } = useAuth();
  const [formData, setFormData] = useState(EMPTY_SIGNUP_FORM);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [oauthProvider, setOauthProvider] = useState('');

  const showAppleButton = useMemo(() => isApplePlatform(), []);
  const visibleOAuthProviders = enabledOAuthProviders.filter(
    (provider) => provider !== APPLE_PROVIDER || showAppleButton
  );
  const primaryOAuthProviders = visibleOAuthProviders.filter((provider) => provider !== APPLE_PROVIDER);
  const secondaryOAuthProviders = visibleOAuthProviders.filter((provider) => provider === APPLE_PROVIDER);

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

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError('');
    setSuccessMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccessMessage('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const { session } = await signUpWithPassword(formData);

      if (session) {
        navigate('/builder', { replace: true });
        return;
      }

      setSuccessMessage('Account created. Check your email to confirm your address, then sign in.');
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOAuthSignup = async (provider) => {
    setOauthProvider(provider);
    setError('');
    setSuccessMessage('');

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
        background: theme.gradient.primary,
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
            padding: `${theme.spacing.xxl}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: theme.colors.white,
            backgroundImage: 'linear-gradient(135deg, #0F2F2F 0%, #1a4d4d 100%)',
          }}
        >
          <h1
            style={{
              fontSize: '2.8rem',
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: theme.spacing.lg,
              color: theme.colors.white,
            }}
          >
            Enter the Digital Atrium.
          </h1>
          <p
            style={{
              fontSize: '1rem',
              color: 'rgba(255, 255, 255, 0.85)',
              lineHeight: 1.8,
              maxWidth: '420px',
              marginBottom: theme.spacing.xl,
            }}
          >
            Create an account with email and password or continue with the social providers enabled for this app.
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: theme.spacing.md,
              marginTop: theme.spacing.xxl,
              background: 'rgba(94, 234, 212, 0.1)',
              padding: `${theme.spacing.md} ${theme.spacing.lg}`,
              borderRadius: theme.borderRadius.full,
              width: 'fit-content',
            }}
          >
            <span style={{ color: theme.colors.white, fontWeight: 600, fontSize: '0.9rem' }}>
              Premium Enterprise Suite
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            padding: `${theme.spacing.xxl} 30px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'white',
          }}
        >
          <motion.div
            style={{
              background: 'white',
              borderRadius: theme.borderRadius.lg,
              padding: `${theme.spacing.xl}`,
              width: '100%',
              maxWidth: '360px',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #f0f0f0',
            }}
          >
            <div style={{ marginBottom: theme.spacing.lg }}>
              <h2
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  color: '#0F2F2F',
                  margin: 0,
                }}
              >
                Create your account
              </h2>
            </div>

            {!isConfigured ? (
              <div
                style={{
                  marginBottom: theme.spacing.md,
                  padding: `${theme.spacing.md}`,
                  borderRadius: theme.borderRadius.md,
                  background: '#fff6db',
                  color: '#7a5d00',
                  fontSize: '0.8rem',
                  lineHeight: 1.6,
                }}
              >
                Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to enable authentication.
              </div>
            ) : null}

            {error ? (
              <div
                style={{
                  background: '#ffe0e0',
                  color: '#d32f2f',
                  padding: `${theme.spacing.sm}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: '0.75rem',
                  marginBottom: theme.spacing.md,
                  fontWeight: 500,
                }}
              >
                {error}
              </div>
            ) : null}

            {successMessage ? (
              <div
                style={{
                  background: '#e6f7ef',
                  color: '#166534',
                  padding: `${theme.spacing.sm}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: '0.75rem',
                  marginBottom: theme.spacing.md,
                  fontWeight: 500,
                }}
              >
                {successMessage}
              </div>
            ) : null}

            {primaryOAuthProviders.length ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${primaryOAuthProviders.length}, minmax(0, 1fr))`,
                  gap: theme.spacing.sm,
                  marginBottom: theme.spacing.md,
                }}
              >
                {primaryOAuthProviders.map((provider) => (
                  <motion.div
                    key={provider}
                    whileHover={{ scale: oauthProvider === provider ? 1 : 1.01 }}
                    whileTap={{ scale: oauthProvider === provider ? 1 : 0.99 }}
                  >
                    <button
                      type="button"
                      disabled={!isConfigured || oauthProvider === provider}
                      onClick={() => handleOAuthSignup(provider)}
                      style={{
                        width: '100%',
                        padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                        background: '#0F2F2F',
                        color: 'white',
                        border: 'none',
                        borderRadius: theme.borderRadius.md,
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        cursor: !isConfigured || oauthProvider === provider ? 'not-allowed' : 'pointer',
                        opacity: !isConfigured || oauthProvider === provider ? 0.7 : 1,
                      }}
                    >
                      {oauthProvider === provider ? 'Redirecting...' : getOAuthProviderLabel(provider)}
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} autoComplete="off" style={{ marginBottom: theme.spacing.md }}>
              <div style={{ display: 'none' }} aria-hidden="true">
                <input type="text" name="signup_username" autoComplete="username" tabIndex={-1} />
                <input type="password" name="signup_password" autoComplete="new-password" tabIndex={-1} />
              </div>

              <div style={{ marginBottom: theme.spacing.md }}>
                <label
                  htmlFor="signup-name"
                  style={{
                    display: 'block',
                    marginBottom: theme.spacing.xs,
                    color: '#333',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  name="signup_full_name"
                  data-field="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  autoComplete="off"
                  style={{
                    width: '100%',
                    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                    borderRadius: theme.borderRadius.md,
                    border: '1px solid #ddd',
                    background: '#f0f0f0',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: theme.spacing.md }}>
                <label
                  htmlFor="signup-email"
                  style={{
                    display: 'block',
                    marginBottom: theme.spacing.xs,
                    color: '#333',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  name="signup_email_address"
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
                    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                    borderRadius: theme.borderRadius.md,
                    border: '1px solid #ddd',
                    background: '#f0f0f0',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: theme.spacing.md }}>
                <label
                  htmlFor="signup-password"
                  style={{
                    display: 'block',
                    marginBottom: theme.spacing.xs,
                    color: '#333',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  name="signup_secret"
                  data-field="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  autoComplete="new-password"
                  style={{
                    width: '100%',
                    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                    borderRadius: theme.borderRadius.md,
                    border: '1px solid #ddd',
                    background: '#f0f0f0',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: theme.spacing.sm }}>
                <label
                  htmlFor="signup-confirm-password"
                  style={{
                    display: 'block',
                    marginBottom: theme.spacing.xs,
                    color: '#333',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Confirm Password
                </label>
                <input
                  id="signup-confirm-password"
                  type="password"
                  name="signup_secret_confirmation"
                  data-field="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                  autoComplete="new-password"
                  style={{
                    width: '100%',
                    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                    borderRadius: theme.borderRadius.md,
                    border: `1px solid ${error ? '#ff6b6b' : '#ddd'}`,
                    background: '#f0f0f0',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <motion.div whileHover={{ scale: submitting ? 1 : 1.02 }} whileTap={{ scale: submitting ? 1 : 0.98 }} style={{ marginBottom: theme.spacing.md }}>
                <button
                  type="submit"
                  disabled={submitting || !isConfigured}
                  style={{
                    width: '100%',
                    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
                    background: '#1a6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: theme.borderRadius.md,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: submitting || !isConfigured ? 'not-allowed' : 'pointer',
                    opacity: submitting || !isConfigured ? 0.7 : 1,
                  }}
                >
                  {submitting ? 'Creating account...' : 'Sign Up'}
                </button>
              </motion.div>
            </form>

            {secondaryOAuthProviders.length ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: theme.spacing.md,
                  }}
                >
                  <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
                  <span
                    style={{
                      color: '#999',
                      margin: `0 ${theme.spacing.sm}`,
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontWeight: 600,
                    }}
                  >
                    Or Sign Up With
                  </span>
                  <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${secondaryOAuthProviders.length}, minmax(0, 1fr))`,
                    gap: theme.spacing.sm,
                    marginBottom: theme.spacing.md,
                  }}
                >
                  {secondaryOAuthProviders.map((provider) => (
                    <SocialButton
                      key={provider}
                      label={getOAuthProviderLabel(provider)}
                      busy={oauthProvider === provider}
                      onClick={() => handleOAuthSignup(provider)}
                    />
                  ))}
                </div>
              </>
            ) : null}

            <p
              style={{
                fontSize: '0.65rem',
                color: '#999',
                textAlign: 'center',
                marginBottom: theme.spacing.sm,
              }}
            >
              By signing up, you agree to our Terms of Service and Privacy Policy.
            </p>
            <p style={{ fontSize: '0.75rem', color: '#666', textAlign: 'center', margin: 0 }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#1a6b6b', textDecoration: 'none', fontWeight: 600 }}>
                Sign in
              </Link>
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
          padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <p style={{ color: '#333', fontSize: '0.85rem', margin: 0, fontWeight: 600 }}>
          Digital Atrium
        </p>
        <div style={{ display: 'flex', gap: theme.spacing.xl }}>
          <Link to="/" style={{ color: '#666', textDecoration: 'none', fontSize: '0.85rem' }}>
            Home
          </Link>
          <Link to="/login" style={{ color: '#666', textDecoration: 'none', fontSize: '0.85rem' }}>
            Login
          </Link>
        </div>
        <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>
          Copyright 2026 Digital Atrium
        </p>
      </motion.div>
    </div>
  );
}
