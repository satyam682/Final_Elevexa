import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import WordReveal from './WordReveal';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Workflow Audit',
    subtitle: '1-on-1 Deep Dive into Bottlenecks',
    desc: 'We map out your existing manual workflows, data schemas, software stack, and customer friction points to pinpoint exact AI automation targets.',
    deliverables: ['Workflow Map Report', 'API Feasibility Check', 'Security Compliance Audit']
  },
  {
    number: '02',
    title: 'Agent Architecture & Web Design',
    subtitle: 'Tailored Intelligence & Sleek UI',
    desc: 'We engineer custom multi-agent topologies, fine-tuned prompts, vector database schemas, and modern React web UI wireframes.',
    deliverables: ['Custom LLM Prompt Pipelines', 'Vector Index Architecture', 'Interactive Web Prototypes']
  },
  {
    number: '03',
    title: 'Frictionless Integration & Testing',
    subtitle: 'Zero Downtime Deployment',
    desc: 'We connect webhooks, enterprise APIs (Stripe, HubSpot, Slack, Salesforce), and run deterministic test suites to ensure 99.9% uptime.',
    deliverables: ['End-to-End Encryption', 'Webhook Health Checks', 'Automated Fallback Triggers']
  },
  {
    number: '04',
    title: 'Continuous Optimization & Scale',
    subtitle: 'Self-Learning Autonomous Loop',
    desc: 'Our monitoring systems log latency, token usage, and accuracy metrics—continuously fine-tuning prompts and scaling server resources automatically.',
    deliverables: ['24/7 Runtime Monitoring', 'Token & Cost Optimization', 'Monthly Capability Updates']
  }
];

export default function ProcessSection() {
  return (
    <section id="process" className="section-padding process-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="inline-badge">
            <Sparkles size={12} />
            <span>4-Step Execution Framework</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="How Elevexa Delivers Results" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            From initial workflow audit to production deployment—our structured methodology guarantees speed, precision, and measurable ROI.
          </p>
        </div>

        <div className="process-timeline">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div 
              key={step.number}
              className="process-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
            >
              <div className="process-card-top">
                <span className="process-step-num">{step.number}</span>
                <div className="process-titles">
                  <span className="process-step-subtitle">{step.subtitle}</span>
                  <h3 className="process-step-title">{step.title}</h3>
                </div>
              </div>

              <p className="process-step-desc">{step.desc}</p>

              <div className="process-deliverables">
                <span className="deliverables-heading">DELIVERABLES:</span>
                <ul>
                  {step.deliverables.map(item => (
                    <li key={item}>
                      <CheckCircle2 size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
