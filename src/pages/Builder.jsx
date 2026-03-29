import { motion } from 'framer-motion';
import EditorPanel from '../components/builder/EditorPanel';
import PreviewPanel from '../components/builder/PreviewPanel';
import Sidebar from '../components/layout/Sidebar';

export default function Builder() {
  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - 70px)',
        background: '#0F2F2F',
        overflow: 'hidden',
      }}
    >
      <Sidebar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          flex: 1,
          borderRight: '1px solid rgba(255, 255, 255, 0.1)',
          overflowY: 'auto',
          padding: '32px',
          background: 'rgba(15, 47, 47, 0.5)',
        }}
      >
        <EditorPanel />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '32px',
          background: 'linear-gradient(135deg, rgba(15, 47, 47, 0.3) 0%, rgba(4, 47, 46, 0.3) 100%)',
        }}
      >
        <PreviewPanel />
      </motion.div>
    </div>
  );
}
