import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  style = {},
  ...props
}) {
  const baseStyles = {
    fontWeight: 700,
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 300ms ease-in-out',
    borderRadius: '16px',
    position: 'relative',
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    letterSpacing: '-0.01em',
  };

  const variants = {
    primary: {
      background: 'linear-gradient(180deg, #f8fffe 0%, #d8f7f2 100%)',
      color: '#0F2F2F',
      border: `1px solid rgba(15, 47, 47, 0.14)`,
      boxShadow: '0 16px 32px rgba(15, 47, 47, 0.14)',
    },
    secondary: {
      background: 'rgba(255, 255, 255, 0.72)',
      border: `1px solid rgba(15, 47, 47, 0.18)`,
      color: '#0F2F2F',
      boxShadow: '0 10px 24px rgba(15, 47, 47, 0.08)',
    },
    ghost: {
      background: 'transparent',
      color: '#D1D5DB',
      border: `1px solid rgba(255, 255, 255, 0.14)`,
    },
  };

  const sizes = {
    sm: {
      padding: '12px 16px',
      fontSize: '0.875rem',
    },
    md: {
      padding: '16px 24px',
      fontSize: '1rem',
    },
    lg: {
      padding: '16px 32px',
      fontSize: '1.2rem',
    },
  };

  const buttonStyle = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size],
    opacity: disabled ? 0.5 : 1,
    ...style,
  };

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
