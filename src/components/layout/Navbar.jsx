import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

export default function Navbar() {
  const { isAuthenticated, profile, signOut, loading } = useAuth();
  const navItems = ['Home', 'Builder', 'Templates', 'Fonts', 'Preview', 'Dashboard'];
  const userLabel = profile?.displayName || profile?.name || profile?.email || 'Professional User';
  const userInitials = profile?.initials || 'PU';

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: `rgba(15, 47, 47, 0.4)`,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid rgba(94, 234, 212, 0.15)`,
        padding: '16px 32px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 30px rgba(94, 234, 212, 0.1)',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #5EEAD4 0%, #34D399 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            textDecoration: 'none',
          }}
        >
          ✨ Resume Builder
        </Link>

        {/* Nav Items */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {navItems.map((item, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.05 }}>
              <Link
                to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                style={{
                  color: '#5EEAD4',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'all 150ms ease-in-out',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#5EEAD4';
                }}
              >
                {item}
              </Link>
            </motion.div>
          ))}

          {/* Auth Buttons */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {loading ? null : isAuthenticated ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px 8px 8px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.17), rgba(255, 255, 255, 0.08))',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    boxShadow: '0 10px 24px rgba(2, 12, 11, 0.35)',
                    color: '#FFFFFF',
                    minWidth: '230px',
                  }}
                  title={userLabel}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '9999px',
                      background: 'linear-gradient(135deg, #5EEAD4 0%, #34D399 100%)',
                      color: '#0F2F2F',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      letterSpacing: '0.04em',
                      flexShrink: 0,
                    }}
                  >
                    {userInitials}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.66rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'rgba(255, 255, 255, 0.72)',
                        lineHeight: 1.2,
                      }}
                    >
                      Professional Profile
                    </span>
                    <span
                      style={{
                        fontSize: '0.91rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {userLabel}
                    </span>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="secondary" size="md" onClick={signOut}>
                    Sign Out
                  </Button>
                </motion.div>
              </>
            ) : (
              <>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="secondary" size="md">
                      Login
                    </Button>
                  </motion.div>
                </Link>
                <Link to="/signup" style={{ textDecoration: 'none' }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="primary" size="md">
                      Sign Up
                    </Button>
                  </motion.div>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
