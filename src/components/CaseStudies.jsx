import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ArrowUpRight } from 'lucide-react';
import WordReveal from './WordReveal';

const CASE_STUDIES = [
  {
    category: 'FINTECH & LOGISTICS',
    title: 'Automated Loan Document Processing with Autonomous Vision RAG',
    metrics: [
      { label: 'Processing Speed', value: '84% Faster' },
      { label: 'Annual Cost Savings', value: '$420,000' }
    ],
    desc: 'Elevexa deployed custom vision RAG agents that extract unstructured PDF bank statements, calculate risk metrics, and update core banking databases automatically.',
    tags: ['Vision RAG', 'OCR Automation', 'PostgreSQL', 'Stripe API']
  },
  {
    category: 'E-COMMERCE & SUPPORT',
    title: '24/7 Multi-Turn Autonomous Customer Resolution System',
    metrics: [
      { label: 'First Response Time', value: '1.2 Seconds' },
      { label: 'Auto-Resolved Tickets', value: '91.4%' }
    ],
    desc: 'Integrated a multi-lingual AI agent into Shopify and Zendesk that resolves returns, order tracking, and refund disputes without human agent escalation.',
    tags: ['Customer AI Agent', 'Shopify API', 'Pinecone', 'Zendesk']
  },
  {
    category: 'SAAS & WEB DEVELOPMENT',
    title: 'Next-Gen B2B Web App & Lead Gen Automation Pipeline',
    metrics: [
      { label: 'Conversion Rate', value: '4.2x Increase' },
      { label: 'Lead Audit Time', value: '< 1 Minute' },
    ],
    desc: 'Engineered a high-speed React web application paired with an instant lead qualification AI agent that scores leads and drafts custom PDF proposals automatically.',
    tags: ['React 19', 'Vite', 'Salesforce API', 'Zapier Replacement']
  }
];

export default function CaseStudies() {
  return (
    <section id="casestudies" className="section-padding casestudies-section">
      <div className="section-container">
        <div className="section-header">
          <div className="inline-badge">
            <TrendingUp size={12} />
            <span>Proven Client Impact</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Measurable Transformation" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            See how forward-thinking enterprises use Elevexa to automate complex workflows and outpace competition.
          </p>
        </div>

        <div className="casestudies-grid">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div 
              key={study.title}
              className="casestudy-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              <div className="casestudy-header">
                <span className="casestudy-category">{study.category}</span>
                <span className="casestudy-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <h3 className="casestudy-title">{study.title}</h3>
              <p className="casestudy-desc">{study.desc}</p>

              <div className="casestudy-metrics-row">
                {study.metrics.map(m => (
                  <div key={m.label} className="casestudy-metric-pill">
                    <span className="metric-val">{m.value}</span>
                    <span className="metric-lbl">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="casestudy-tags">
                {study.tags.map(tag => (
                  <span key={tag} className="tech-tag-pill">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
