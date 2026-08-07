import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, ArrowRight } from 'lucide-react';
import NavigationMenu from './components/NavigationMenu';
import AgentSimulator from './components/AgentSimulator';
import ServicesSection from './components/ServicesSection';
import RoiCalculator from './components/RoiCalculator';
import ProcessSection from './components/ProcessSection';
import CaseStudies from './components/CaseStudies';
import TestimonialsSection from './components/TestimonialsSection';
import TeamSection from './components/TeamSection';
import FaqSection from './components/FaqSection';
import ContactModal from './components/ContactModal';
import FooterSection from './components/FooterSection';
import WordReveal from './components/WordReveal';
import VerticalBarCurtain from './components/VerticalBarCurtain';
import './index.css';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const EASE = [0.16, 1, 0.3, 1];

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <div className="main-app-wrapper">
      {/* Navigation Menu Drawer Modal */}
      <NavigationMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onOpenContact={handleOpenContact}
      />

      {/* Contact & Discovery Call Modal */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={handleCloseContact} 
      />

      {/* HERO SECTION */}
      <div className="hero-container">
        {/* Fixed Top Navbar */}
        <motion.header 
          className="navbar-wrapper"
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {/* Left Side Navigation Items */}
          <div className="nav-left nav-item-interactive">
            {/* Brand Logo & Text */}
            <button className="brand-logo-group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src="/Elevexa_Emblem.png" alt="Elevexa" className="brand-emblem-icon" />
              <span className="brand-emblem-text">levexa</span>
            </button>

            {/* Menu Button */}
            <button className="menu-btn" onClick={() => setIsMenuOpen(true)} aria-label="Open menu">
              <span className="menu-icon-circle">
                <Plus size={12} strokeWidth={3} />
              </span>
              <span>Menu</span>
            </button>

            {/* Tags Pill */}
            <div className="tags-pill">
              <span>AI Agents</span>
              <span>Web Engineering</span>
            </div>
          </div>

          {/* Right Side Navigation Items */}
          <div className="nav-right nav-item-interactive">
            <button className="adaptive-pill" onClick={handleOpenContact} aria-label="Adaptive Systems">
              <span className="adaptive-circle">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="3" cy="3" r="1.25" fill="currentColor" />
                  <circle cx="9" cy="3" r="1.25" fill="currentColor" />
                  <circle cx="3" cy="9" r="1.25" fill="currentColor" />
                  <circle cx="9" cy="9" r="1.25" fill="currentColor" />
                </svg>
              </span>
              <span className="adaptive-label">Get Started</span>
            </button>
          </div>
        </motion.header>

        {/* Video Background Container */}
        <div className="video-background-wrapper">
          <motion.div 
            className="video-container"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: EASE }}
          >
            <video 
              className="hero-video"
              autoPlay 
              muted 
              loop 
              playsInline
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
            />
          </motion.div>
        </div>

        {/* Hero Footer Overlay */}
        <motion.footer 
          className="footer-wrapper"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: EASE }}
        >
          {/* Left Block */}
          <div className="footer-left-block">
            <motion.div 
              className="subtitle-line"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
            >
              <span className="black-dot" />
              <span>Elevexa • AI Automation & Web Engineering Agency 2026</span>
            </motion.div>

            <h1 className="hero-heading">
              <WordReveal text="Autonomous AI /" delayOffset={0.7} /><br />
              <WordReveal text="Agents. Built for Scale." delayOffset={0.9} />
            </h1>

            <motion.div 
              className="buttons-group"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            >
              <a href="#services" className="btn-primary" style={{ textDecoration: 'none' }}>
                <span>Explore Capabilities</span>
                <ArrowRight size={14} />
              </a>
              <button className="btn-secondary" onClick={handleOpenContact}>
                <span>Book Discovery Call</span>
              </button>
            </motion.div>
          </div>

          {/* Right Block */}
          <div className="footer-right-block">
            <span className="tag-pill-white">AI Agents</span>
            <span className="tag-pill-white">Web Engineering</span>
            <span className="tag-pill-white">Hyper-Automation</span>
          </div>
        </motion.footer>
      </div>

      {/* Hero to Services Scroll Curtain Transition */}
      <VerticalBarCurtain variant="hero" barCount={26} />

      {/* CORE AGENCY SECTIONS */}
      <ServicesSection onOpenContact={handleOpenContact} />
      <AgentSimulator />
      <RoiCalculator onOpenContact={handleOpenContact} />
      <ProcessSection />
      <CaseStudies />
      <TestimonialsSection />
      <TeamSection />
      <FaqSection />

      {/* Scroll Curtain Transition into Footer CTA Section */}
      <VerticalBarCurtain variant="footer" barCount={26} />

      <FooterSection onOpenContact={handleOpenContact} />
    </div>
  );
}
