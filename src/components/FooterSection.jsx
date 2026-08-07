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
              <div className="brand-logo-group-footer">
                <img src="/Elevexa_Emblem.png" alt="Elevexa" className="footer-emblem-icon" />
                <span className="footer-emblem-text">levexa</span>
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
