import React, { useState, useEffect } from 'react';
import { X, Mail, ShieldCheck, Sparkles } from 'lucide-react';

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const teamMembers = [
    {
      id: 'satyam',
      name: 'Satyam Kadavla',
      role: 'Founder & Product Lead',
      experience: 'Head of Data Analytics & QC @ OnBase',
      image: '/Satyam.png',
      bio: 'Pioneering autonomous AI agent architecture, vector RAG systems, and next-generation enterprise product engineering at Elevexa.',
      stats: [
        { value: '15+', label: 'Successful Projects' },
        { value: '40+', label: 'Automations Built' }
      ],
      socials: {
        linkedin: 'https://www.linkedin.com/in/satyam-ai-automation',
        email: 'mailto:satyamkadavla19@gmail.com'
      }
    },
    {
      id: 'harshil',
      name: 'Harshil Panchal',
      role: 'Founder & Client Success Management Lead',
      experience: 'Enterprise Client Success & Account Strategy',
      image: '/Harshil.png',
      bio: 'Driving end-to-end client success, strategic enterprise account growth, and seamless implementation strategy at Elevexa.',
      stats: [
        { value: '99.4%', label: 'Client Retention' },
        { value: '50+', label: 'Accounts Managed' }
      ],
      socials: {
        linkedin: 'https://www.linkedin.com/in/harshilpanchal07/',
        email: 'mailto:harshil@elevexa.com'
      }
    }
  ];

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section 
      className="board-directors-section" 
      id="team"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* High-Tech Grid Pattern Layer & Ambient Glow */}
      <div className="directors-grid-bg" />
      <div className="directors-ambient-glow" />

      {/* Giant Background Watermark Text "ELEVEXA" - HIDDEN BY DEFAULT, REVEALS ONLY UNDER CURSOR */}
      <div className="directors-watermark-wrapper">
        <div 
          className={`directors-giant-bg-text ${isHovered ? 'active' : ''}`}
          style={{
            maskImage: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
            WebkitMaskImage: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          }}
        >
          ELEVEXA
        </div>
      </div>

      <div className="section-container" style={{ position: 'relative', zIndex: 3 }}>
        {/* Title */}
        <h2 className="directors-title">Board Of Directors</h2>
        <p className="directors-hint">Click on any profile to view full credentials & bio</p>

        {/* Directors Grid */}
        <div className="directors-grid">
          {teamMembers.map((member) => (
            <div 
              className="director-card" 
              key={member.id}
              onClick={() => setSelectedMember(member)}
              role="button"
              tabIndex={0}
            >
              {/* Crimson Red Backdrop */}
              <div className="director-backdrop" />

              {/* Vertical Watermark Text */}
              <span className="vertical-watermark-text">ELEVEXA</span>

              {/* Person Cutout / Photo */}
              <img 
                src={member.image} 
                alt={member.name} 
                className="director-photo"
              />

              {/* Bottom Dark Gradient Overlay + Name & Role */}
              <div className="director-info-overlay">
                <h3 className="director-name">{member.name}</h3>
                <p className="director-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POPUP FULLSCREEN MODAL (MATCHING REFERENCE DESIGN) */}
      {selectedMember && (
        <div 
          className="team-modal-overlay" 
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="team-modal-card" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="team-modal-close" 
              onClick={() => setSelectedMember(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="team-modal-body">
              {/* Left Column: Details & Bio Content */}
              <div className="modal-content-col">
                <div className="modal-brand-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
                    <circle cx="5" cy="19" r="1.5" fill="#e11d48" stroke="none" />
                    <path d="M19 4C19 5.5 20.5 7 22 7C20.5 7 19 8.5 19 10C19 8.5 17.5 7 16 7C17.5 7 19 5.5 19 4Z" fill="#e11d48" stroke="none" />
                  </svg>
                  <span>ELEVEXA • EXECUTIVE PROFILE</span>
                </div>

                <h2 className="modal-member-name">{selectedMember.name}</h2>
                <p className="modal-member-role">{selectedMember.role}</p>

                {/* Curved Arrow Graphic */}
                <div className="modal-curved-arrow">
                  <svg width="70" height="35" viewBox="0 0 70 35" fill="none" stroke="#e11d48" strokeWidth="1.8">
                    <path d="M 5 30 Q 20 5 65 15" strokeDasharray="3 3" />
                    <polyline points="58,8 65,15 62,22" fill="none" />
                  </svg>
                </div>

                {/* Past / Executive Position Tag */}
                <div className="modal-exp-tag">
                  <ShieldCheck size={14} className="exp-icon" />
                  <span>{selectedMember.experience}</span>
                </div>

                <p className="modal-bio">{selectedMember.bio}</p>

                {/* Metrics Stats */}
                <div className="modal-stats-grid">
                  {selectedMember.stats.map((stat, idx) => (
                    <div className="modal-stat-card" key={idx}>
                      <span className="modal-stat-num">{stat.value}</span>
                      <span className="modal-stat-lbl">{stat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons / Social Links */}
                <div className="modal-action-row">
                  <a 
                    href={selectedMember.socials.linkedin} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="modal-btn linkedin"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href={selectedMember.socials.email} 
                    className="modal-btn email"
                  >
                    <Mail size={15} />
                    <span>Contact Email</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Reference Orbital Ring Canvas & Portrait */}
              <div className="modal-portrait-col">
                {/* Orbital Ring Background Vectors */}
                <svg className="orbital-rings-svg" viewBox="0 0 400 400" fill="none">
                  <circle cx="200" cy="240" r="170" stroke="#e11d48" strokeWidth="1.2" strokeOpacity="0.3" />
                  <circle cx="200" cy="240" r="130" stroke="#e11d48" strokeWidth="1" strokeOpacity="0.4" />
                  <circle cx="200" cy="240" r="95" stroke="#e11d48" strokeWidth="1" strokeOpacity="0.5" />
                </svg>

                {/* Crimson Circle Backdrop */}
                <div className="portrait-crimson-circle" />

                {/* Member Photo */}
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name} 
                  className="modal-portrait-photo"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
