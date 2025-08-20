import React from 'react';
import { motion } from 'framer-motion';

const FadeInUp = ({ children, delay = 0, duration = 0.6, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration,
        delay,
        ease: "easeOut"
      }}
      viewport={{ once: true }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default FadeInUp;