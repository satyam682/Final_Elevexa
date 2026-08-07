import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function FooterSection({ onOpenContact }) {
  return (
    <footer className="extended-footer">
      {/* High Impact Call To Action Banner */}
      <div className="cta-banner-wrapper">
        <div className="section-container">
          <div className="cta-banner-card">
            {/* Ambient Background Aura & Tech Dot Matrix */}
            <div className="cta-dot-grid" />
            <div className="cta-glow-aurora glow-left" />
            <div className="cta-glow-aurora glow-right" />

            <div className="cta-banner-grid">
              {/* Left Column: Heading */}
              <div className="cta-col-left">
                <div className="inline-badge white">
                  <Sparkles size={12} />
                  <span>Start Your Transformation</span>
                </div>
                <h2 className="cta-title">Upgrade Your AI & Web Operations Today</h2>
              </div>

              {/* Center Column: 3D Isometric Floating Glass Plates Animation */}
              <div className="cta-col-center">
                <div className="cta-3d-stage">
                  <div className="cta-3d-stack">
                    <div className="cta-glass-plate plate-1">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                    <div className="cta-glass-plate plate-2">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                    <div className="cta-glass-plate plate-3">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                    <div className="cta-glass-plate plate-4">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                    <div className="cta-glass-plate plate-5">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                    <div className="cta-glass-plate plate-6">
                      <div className="plate-inner-grid" />
                      <div className="plate-edge-glow" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Description & Action Buttons */}
              <div className="cta-col-right">
                <p className="cta-desc">
                  Elevexa unlocks unprecedented accuracy, speed, and automation for modern enterprises. Deploy autonomous workflows in days.
                </p>
                <div className="cta-buttons">
                  <button className="btn-primary cta-btn-main" onClick={onOpenContact}>
                    <span>Book Free Discovery Call</span>
                    <ArrowRight size={14} />
                  </button>
                  <a href="#simulator" className="btn-secondary cta-btn-sec">
                    <span>AI Simulator</span>
                  </a>
                </div>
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

          {/* Giant Elevexa Outline Typography with Silver Shine (LlamaIndex Style) */}
          <div className="footer-giant-brand-wrapper">
            <svg 
              viewBox="0 0 1000 180" 
              className="footer-giant-svg"
              preserveAspectRatio="xMidYMid meet"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="silverShineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)">
                    <animate attributeName="offset" values="-0.5; 1.5; -0.5" dur="5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="35%" stopColor="rgba(210, 220, 235, 0.45)">
                    <animate attributeName="offset" values="-0.15; 1.85; -0.15" dur="5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="50%" stopColor="#FFFFFF">
                    <animate attributeName="offset" values="0; 2; 0" dur="5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="65%" stopColor="rgba(210, 220, 235, 0.45)">
                    <animate attributeName="offset" values="0.15; 2.15; 0.15" dur="5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="100%" stopColor="rgba(255, 255, 255, 0.15)">
                    <animate attributeName="offset" values="0.5; 2.5; 0.5" dur="5s" repeatCount="indefinite" />
                  </stop>
                </linearGradient>
              </defs>
              
              <text 
                x="50%" 
                y="65%" 
                textAnchor="middle" 
                dominantBaseline="middle"
                className="footer-svg-text"
              >
                Elevexa
              </text>
            </svg>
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
