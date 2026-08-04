import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2, Building2 } from 'lucide-react';
import WordReveal from './WordReveal';

const TESTIMONIALS = [
  {
    company: 'RsTradixGlobal',
    role: 'Founder & CEO',
    author: 'RsTradixGlobal Founder',
    quote: 'Elevexa engineered an autonomous AI trading log & market data scraping pipeline for RsTradixGlobal. Our team reclaimed 35+ hours every week while processing complex market data with 99.9% uptime!',
    metrics: '35+ Hrs/Wk Reclaimed • 10x Data Speed',
    avatarLetter: 'R',
    accentColor: '#000000'
  },
  {
    company: 'Pitrakripa Trader',
    role: 'Founder',
    author: 'Pitrakripa Trader Founder',
    quote: 'The web development & inventory hyper-automation built by Elevexa completely transformed Pitrakripa Trader. Order processing time dropped from 3 hours to under 2 minutes!',
    metrics: '98% Processing Time Cut • 24/7 Auto Orders',
    avatarLetter: 'P',
    accentColor: '#000000'
  },
  {
    company: 'Solar Power',
    role: 'Founder & Director',
    author: 'Solar Power Founder',
    quote: 'Elevexa developed an instant AI solar lead-qualification agent paired with a modern web portal. Our lead-to-consultation conversion jumped by 320% within the first 45 days of launch!',
    metrics: '320% Conversion Increase • Instant AI Audits',
    avatarLetter: 'S',
    accentColor: '#000000'
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding testimonials-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="inline-badge">
            <Building2 size={12} />
            <span>Founder Testimonials</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Trusted by Industry Leaders" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            Hear directly from the founders of RsTradixGlobal, Pitrakripa Trader, and Solar Power on how Elevexa transformed their operations.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div 
              key={item.company}
              className="testimonial-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
            >
              <div className="testimonial-card-top">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#000000" color="#000000" />
                  ))}
                </div>
                <div className="quote-icon-box">
                  <Quote size={18} />
                </div>
              </div>

              <p className="testimonial-quote">"{item.quote}"</p>

              <div className="testimonial-metric-badge">
                <span>⚡ {item.metrics}</span>
              </div>

              <div className="testimonial-author-block">
                <div className="author-avatar-circle">
                  <span>{item.avatarLetter}</span>
                </div>
                <div className="author-details">
                  <h4 className="author-name">{item.author}</h4>
                  <span className="author-company">{item.role}, <strong>{item.company}</strong></span>
                </div>
                <div className="verified-badge" title="Verified Client">
                  <CheckCircle2 size={14} color="#000000" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
