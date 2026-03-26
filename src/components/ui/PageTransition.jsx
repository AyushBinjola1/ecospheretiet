import React from 'react';
import { motion } from 'framer-motion';

export default function PageTransition({ children, transitionKey = 'page' }) {
  return (
    <motion.div
      key={transitionKey}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
