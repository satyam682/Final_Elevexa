import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function FooterSection({ onOpenContact }) {
  return (
    <footer className="extended-footer">
      {/* High Impact Call To Action Banner */}
      <div className="cta-banner-wrapper">
        <div className="section-container">
          <div className="cta-banner-card">
            <div className="cta-banner-content">
              <div className="inline-badge white">
                <Sparkles size={12} />
                <span>Start Your Transformation</span>
              </div>
              <h2 className="cta-title">Ready to Deploy AI Agents & Modern Web Systems?</h2>
              <p className="cta-desc">
                Partner with Elevexa to automate manual overhead, scale revenue pipelines, and lead your industry in 2026.
              </p>
              <div className="cta-buttons">
                <button className="btn-primary cta-btn-main" onClick={onOpenContact}>
                  <span>Book Free Discovery Call</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Agency Footer Links */}
      <div className="footer-links-wrapper">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-col-brand">
              <div className="brand-logo-group">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="8" fill="#FFFFFF" />
                  <path d="M9 7H23C23.5523 7 24 7.44772 24 8V10C24 10.5523 23.5523 11 23 11H13V14H21C21.5523 14 22 14.4477 22 15V17C22 17.5523 21.5523 18 21 18H13V21H23C23.5523 21 24 21.4477 24 22V24C24 24.5523 23.5523 25 23 25H9C8.44772 25 8 24.5523 8 24V8C8 7.44772 8.44772 7 9 7Z" fill="#000000" />
                  <circle cx="23" cy="16" r="1.5" fill="#4ADE80" />
                </svg>
                <span className="brand-text" style={{ display: 'block' }}>Elevexa</span>
              </div>
              <p className="footer-brand-desc">
                Next-generation agency specializing in Autonomous AI Agents, Custom Web Engineering, and Enterprise Hyper-Automation.
              </p>
              <div className="system-status-badge">
                <span className="status-pulse" />
                <span>All Systems Operational (99.98% Uptime)</span>
              </div>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">NAVIGATION</span>
              <ul>
                <li><a href="#services">Capabilities</a></li>
                <li><a href="#simulator">AI Agent Simulator</a></li>
                <li><a href="#calculator">ROI Calculator</a></li>
                <li><a href="#process">4-Step Process</a></li>
                <li><a href="#casestudies">Case Studies</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">SOLUTIONS</span>
              <ul>
                <li><a href="#services">Autonomous LLMs</a></li>
                <li><a href="#services">React / Vite Web Apps</a></li>
                <li><a href="#services">Vector RAG Pipelines</a></li>
                <li><a href="#services">API Automation</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">CONNECT</span>
              <ul>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); onOpenContact(); }}>Book Call</a></li>
                <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a href="https://x.com" target="_blank" rel="noreferrer">Twitter / X</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <p>© 2026 Elevexa Inc. All rights reserved. Designed for ultra-performance.</p>
            <div className="legal-links">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Security</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
