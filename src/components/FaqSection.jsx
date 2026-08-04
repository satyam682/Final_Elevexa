import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import WordReveal from './WordReveal';

const FAQS = [
  {
    q: 'How long does a custom AI Agent or Web project take to build?',
    a: 'Most web development projects and custom AI Agent prototypes are deployed within 2 to 4 weeks. Complex enterprise multi-agent workflows with RAG integration take approximately 4 to 6 weeks from initial audit to production rollout.'
  },
  {
    q: 'How secure is our enterprise data when using Elevexa AI Agents?',
    a: 'We enforce strict SOC-2 compliant encryption protocols. Your proprietary data is hosted in dedicated isolated vector databases or private server environments. We never use client data to train public LLM models.'
  },
  {
    q: 'Can Elevexa integrate with our existing software stack?',
    a: 'Yes. Elevexa AI agents and web systems connect seamlessly via REST APIs, GraphQL, gRPC, and webhooks to tools like Stripe, Salesforce, HubSpot, Zendesk, PostgreSQL, Supabase, and custom internal software.'
  },
  {
    q: 'What makes Elevexa different from off-the-shelf SaaS AI tools?',
    a: 'Off-the-shelf tools are generic and break under edge cases. Elevexa designs 100% custom deterministic agent logic, fine-tuned RAG vector indexes, and custom-coded React frontend interfaces tailored specifically to your business mechanics.'
  },
  {
    q: 'What is the pricing model for agency services?',
    a: 'We offer fixed-scope milestone pricing for web applications and custom agent builds, as well as monthly automation management & optimization retainers. Every project starts with a free ROI & feasibility audit.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="section-padding faq-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="inline-badge">
            <Sparkles size={12} />
            <span>Got Questions?</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Frequently Asked Questions" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            Everything you need to know about partnering with Elevexa for AI automation & web development.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={faq.q} className={`faq-item ${isOpen ? 'active' : ''}`}>
                <button 
                  className="faq-question-btn"
                  onClick={() => toggleFaq(idx)}
                >
                  <span className="faq-question-text">{faq.q}</span>
                  <span className="faq-icon-box">
                    <ChevronDown size={16} className={`faq-chevron ${isOpen ? 'rotated' : ''}`} />
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      className="faq-answer-wrapper"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="faq-answer-text">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
