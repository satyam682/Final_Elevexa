import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Send, Sparkles } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'AI Agents & Automation',
    budget: '$5k - $15k',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Auto close after 3 seconds on submit success
    }, 3000);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      service: 'AI Agents & Automation',
      budget: '$5k - $15k',
      message: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div 
            className="modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>

            {!submitted ? (
              <div className="modal-content">
                <div className="modal-header">
                  <div className="inline-badge">
                    <Sparkles size={12} />
                    <span>Free Strategy Session</span>
                  </div>
                  <h3>Book an Elevexa Discovery Call</h3>
                  <p>Tell us about your project or automation goals. We respond in &lt; 4 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group-row">
                    <div className="form-field">
                      <label>Your Name *</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="form-field">
                      <label>Work Email *</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-group-row">
                    <div className="form-field">
                      <label>Primary Service Needed</label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                      >
                        <option>AI Agents & Automation</option>
                        <option>Web & Frontend Engineering</option>
                        <option>Enterprise RAG & Search</option>
                        <option>Full Agency Stack</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label>Estimated Budget</label>
                      <select 
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      >
                        <option>$5k - $15k</option>
                        <option>$15k - $30k</option>
                        <option>$30k - $50k+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label>Project Details / Bottlenecks</label>
                    <textarea 
                      rows="3" 
                      placeholder="Briefly describe what you want to build or automate..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <button type="submit" className="btn-primary form-submit-btn">
                    <span>Submit Discovery Request</span>
                    <Send size={14} />
                  </button>
                </form>
              </div>
            ) : (
              <div className="modal-success-view">
                <div className="success-icon-circle">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Request Received!</h3>
                <p>Thank you, {formData.name}. Our lead AI architect will review your project details and email you within 4 hours.</p>
                <button className="btn-primary" onClick={handleReset}>
                  Back to Website
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
