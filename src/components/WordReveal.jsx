import React from 'react';
import { motion } from 'motion/react';

export default function WordReveal({ 
  text, 
  className = '', 
  delayOffset = 0.2, 
  duration = 0.45, 
  stagger = 0.04 
}) {
  if (!text) return null;

  const words = text.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delayOffset
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: duration,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.span 
      className={`word-reveal-container ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      style={{ display: 'inline' }}
    >
      {words.map((word, i) => (
        <motion.span 
          key={`${word}-${i}`} 
          variants={wordVariants}
          style={{ 
            display: 'inline-block', 
            marginRight: '0.28em',
            willChange: 'transform, opacity, filter'
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
