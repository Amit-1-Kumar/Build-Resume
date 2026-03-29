
export default function Input({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  className = '',
  ...props
}) {
  const inputStyle = {
    backgroundColor: 'transparent',
    color: '#D1D5DB',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '12px 16px',
    backdropFilter: 'blur(10px)',
    transition: 'all 300ms ease-in-out',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: '1rem',
    outline: 'none',
    width: '100%',
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = '#5EEAD4';
    e.target.style.boxShadow = '0 0 20px rgba(94, 234, 212, 0.3)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={inputStyle}
      className={className}
      {...props}
    />
  );
}
