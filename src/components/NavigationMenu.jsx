import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Bot, Globe } from 'lucide-react';

export default function NavigationMenu({ isOpen, onClose, onOpenContact }) {
  const navLinks = [
    { title: "Services & Tech", href: "#services", tag: "Core" },
    { title: "AI Agent Playground", href: "#simulator", tag: "Live Demo" },
    { title: "ROI Calculator", href: "#calculator", tag: "Interactive" },
    { title: "Execution Process", href: "#process", tag: "4 Steps" },
    { title: "Client Impact", href: "#casestudies", tag: "Results" },
    { title: "Client Testimonials", href: "#testimonials", tag: "Founders" },
    { title: "FAQ", href: "#faq", tag: "Questions" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            className="nav-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer Content Panel */}
          <motion.div 
            className="nav-drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="nav-drawer-header">
              <div className="brand-logo-group">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="8" fill="#000000" />
                  <path d="M9 7H23C23.5523 7 24 7.44772 24 8V10C24 10.5523 23.5523 11 23 11H13V14H21C21.5523 14 22 14.4477 22 15V17C22 17.5523 21.5523 18 21 18H13V21H23C23.5523 21 24 21.4477 24 22V24C24 24.5523 23.5523 25 23 25H9C8.44772 25 8 24.5523 8 24V8C8 7.44772 8.44772 7 9 7Z" fill="#FFFFFF" />
                  <circle cx="23" cy="16" r="1.5" fill="#4ADE80" />
                </svg>
                <span className="brand-text" style={{ display: 'block' }}>Elevexa</span>
              </div>
              
              <button className="drawer-close-btn" onClick={onClose} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <div className="nav-drawer-body">
              <span className="nav-drawer-caption">NAVIGATION</span>
              <ul className="nav-drawer-links">
                {navLinks.map((link, idx) => (
                  <motion.li 
                    key={link.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.04 }}
                  >
                    <a 
                      href={link.href} 
                      onClick={onClose}
                      className="nav-drawer-link"
                    >
                      <span className="link-title">{link.title}</span>
                      <span className="link-badge">{link.tag}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="nav-drawer-services-preview">
                <div className="preview-card">
                  <Bot size={18} />
                  <div>
                    <h4>Autonomous AI Agents</h4>
                    <p>Custom LLMs & multi-agent workflows</p>
                  </div>
                </div>
                <div className="preview-card">
                  <Globe size={18} />
                  <div>
                    <h4>Web Development</h4>
                    <p>Next-gen React & web engineering</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-drawer-footer">
              <button 
                className="btn-primary drawer-cta-btn"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
              >
                <span>Book Discovery Call</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
