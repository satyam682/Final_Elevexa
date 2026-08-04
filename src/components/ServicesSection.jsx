import React from 'react';
import { motion } from 'motion/react';
import { Bot, Globe, Zap, Database, ArrowRight, Cpu } from 'lucide-react';
import WordReveal from './WordReveal';

const SERVICES = [
  {
    icon: Bot,
    title: 'Autonomous AI Agents',
    tagline: 'Multi-agent orchestration & self-operating LLM workflows.',
    desc: 'We build custom AI agents that execute complex multi-step reasoning, query external databases, write code, and communicate across channels without human bottleneck.',
    tags: ['LangChain', 'LlamaIndex', 'OpenAI API', 'AutoGPT', 'Python']
  },
  {
    icon: Globe,
    title: 'Web & Digital Engineering',
    tagline: 'High-speed React, Vite & Next.js enterprise web applications.',
    desc: 'From lightning-fast consumer web apps to complex SaaS dashboards, we design and code ultra-responsive, beautiful web interfaces crafted for conversion and scale.',
    tags: ['React 19', 'Next.js', 'Vite', 'TypeScript', 'Node.js']
  },
  {
    icon: Zap,
    title: 'Hyper-Automation Pipelines',
    tagline: 'Eliminate repetitive manual tasks with zero-latency triggers.',
    desc: 'Seamlessly connect your CRM, payment gateways, internal databases, and communication channels into unified, fault-tolerant automated pipelines.',
    tags: ['Webhooks', 'REST APIs', 'Supabase', 'AWS Lambda', 'Docker']
  },
  {
    icon: Database,
    title: 'Enterprise RAG & Neural Search',
    tagline: 'Turn your unstructured company knowledge into instant AI answers.',
    desc: 'Private vector database infrastructure that indexes PDFs, spreadsheets, and internal databases with strict permission controls and high semantic accuracy.',
    tags: ['Pinecone', 'Qdrant', 'Vector Embeddings', 'RAG Security', 'PostgreSQL']
  }
];

export default function ServicesSection({ onOpenContact }) {
  return (
    <section id="services" className="section-padding services-section">
      <div className="section-container">
        <div className="section-header">
          <div className="inline-badge">
            <Cpu size={12} />
            <span>Capabilities & Services</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Engineered for AI Supremacy" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            We bridge state-of-the-art artificial intelligence with world-class web development to build systems that automate work and accelerate revenue.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => {
            const IconComp = service.icon;
            return (
              <motion.div 
                key={service.title}
                className="service-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="service-card-header">
                  <div className="service-icon-box">
                    <IconComp size={22} />
                  </div>
                  <span className="service-number">0{index + 1}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-tagline">{service.tagline}</p>
                <p className="service-desc">{service.desc}</p>

                <div className="service-tags">
                  {service.tags.map(t => (
                    <span key={t} className="tech-tag-pill">{t}</span>
                  ))}
                </div>

                <div className="service-card-footer">
                  <button className="service-action-btn" onClick={onOpenContact}>
                    <span>Request Custom Build</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
