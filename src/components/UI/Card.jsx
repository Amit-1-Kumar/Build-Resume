import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { translateY: -4 } : {}}
      transition={{ duration: 0.3 }}
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        color: '#1F2937',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
