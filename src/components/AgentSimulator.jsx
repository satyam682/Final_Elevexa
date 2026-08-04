import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, RefreshCw, Bot, CheckCircle2, Sparkles, Code, Cpu } from 'lucide-react';
import WordReveal from './WordReveal';

const AGENT_PRESETS = [
  {
    id: 'scrape',
    name: 'DataScrape & Research Agent',
    icon: Code,
    desc: 'Autonomous web scraping, document parsing & structured JSON synthesis.',
    logs: [
      { type: 'info', text: 'Initializing Elevexa DataScrape Core v4.2...' },
      { type: 'step', text: 'Target: https://api.target-industry-data.com/insights' },
      { type: 'step', text: 'Bypassing Cloudflare protections with headless bionic proxy...' },
      { type: 'success', text: 'Extracted 1,420 product records in 340ms.' },
      { type: 'step', text: 'Running LLM schema validation & deduplication...' },
      { type: 'data', text: 'OUTPUT: { "status": 200, "parsed_items": 1420, "accuracy": "99.9%" }' }
    ]
  },
  {
    id: 'support',
    name: 'Autonomous Customer Agent',
    icon: Bot,
    desc: '24/7 AI agent resolving complex multi-turn user tickets & CRM updates.',
    logs: [
      { type: 'info', text: 'Incoming Ticket #8942: "API Rate limit exceeded on production server"' },
      { type: 'step', text: 'Querying Pinecone Vector DB for enterprise knowledge base...' },
      { type: 'step', text: 'Found matching resolution pattern (similarity score: 0.984)' },
      { type: 'step', text: 'Executing auto-tier upgrade in Stripe API webhook...' },
      { type: 'success', text: 'Ticket resolved in 1.2s without human intervention.' },
      { type: 'data', text: 'SATISFACTION SCORE: 5/5 ⭐ (Logged to Zendesk & Slack)' }
    ]
  },
  {
    id: 'automation',
    name: 'Workflow Hyper-Automator',
    icon: Cpu,
    desc: 'Connects Postgres, HubSpot, Slack, and AWS Lambda pipelines autonomously.',
    logs: [
      { type: 'info', text: 'Webhook Trigger: New Enterprise Lead ($50k ARR tier)' },
      { type: 'step', text: 'Enriching company profile via Clearbit & LinkedIn APIs...' },
      { type: 'step', text: 'Generating customized pitch deck & ROI PDF report...' },
      { type: 'step', text: 'Scheduling Zoom calendar slot & notifying Sales VP in Slack...' },
      { type: 'success', text: 'End-to-end pipeline executed in 850ms.' },
      { type: 'data', text: 'PIPELINE STATUS: Automation Completed ⚡' }
    ]
  }
];

export default function AgentSimulator() {
  const [activePreset, setActivePreset] = useState(AGENT_PRESETS[0]);
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const startSimulation = (preset) => {
    setIsSimulating(true);
    setVisibleLogs([]);
    
    preset.logs.forEach((log, index) => {
      setTimeout(() => {
        setVisibleLogs(prev => [...prev, log]);
        if (index === preset.logs.length - 1) {
          setIsSimulating(false);
        }
      }, (index + 1) * 450);
    });
  };

  useEffect(() => {
    startSimulation(activePreset);
  }, [activePreset]);

  return (
    <section id="simulator" className="section-padding simulator-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="inline-badge">
            <Sparkles size={12} />
            <span>Interactive Playground</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Test Elevexa AI Agents Live" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            Experience real-time autonomous execution across data extraction, customer workflows, and enterprise APIs.
          </p>
        </div>

        <div className="simulator-grid">
          {/* Preset Selector Sidebar */}
          <div className="simulator-sidebar">
            <span className="sidebar-label">SELECT AGENT PRESET</span>
            <div className="preset-list">
              {AGENT_PRESETS.map((preset) => {
                const IconComponent = preset.icon;
                const isActive = activePreset.id === preset.id;

                return (
                  <button 
                    key={preset.id}
                    className={`preset-card ${isActive ? 'active' : ''}`}
                    onClick={() => !isSimulating && setActivePreset(preset)}
                    disabled={isSimulating}
                  >
                    <div className="preset-icon-box">
                      <IconComponent size={18} />
                    </div>
                    <div className="preset-info">
                      <h4>{preset.name}</h4>
                      <p>{preset.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Terminal Console View */}
          <div className="terminal-console">
            <div className="terminal-topbar">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="terminal-title">
                <Terminal size={13} />
                <span>elevexa-agent-runtime ~ {activePreset.id}.sh</span>
              </div>
              <button 
                className="terminal-rerun-btn"
                onClick={() => !isSimulating && startSimulation(activePreset)}
                disabled={isSimulating}
                title="Rerun Simulation"
              >
                <RefreshCw size={13} className={isSimulating ? 'spinning' : ''} />
              </button>
            </div>

            <div className="terminal-body">
              {visibleLogs.map((log, i) => (
                <motion.div 
                  key={i} 
                  className={`log-line log-${log.type}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="log-time">[00:00:0{i + 1}]</span>
                  {log.type === 'success' && <CheckCircle2 size={13} className="log-icon-success" />}
                  <span className="log-text">{log.text}</span>
                </motion.div>
              ))}

              {isSimulating && (
                <div className="log-cursor">
                  <span className="blink">_</span>
                </div>
              )}
            </div>

            <div className="terminal-footer">
              <div className="status-indicator">
                <span className={`status-dot ${isSimulating ? 'busy' : 'ready'}`} />
                <span>{isSimulating ? 'EXECUTION IN PROGRESS...' : 'AGENT EXECUTION COMPLETED'}</span>
              </div>
              <span className="terminal-runtime-tag">Latency: 24ms • 100% Deterministic</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
