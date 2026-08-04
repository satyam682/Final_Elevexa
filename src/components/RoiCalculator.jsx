import React, { useState } from 'react';
import { Sliders, TrendingUp, Clock, Sparkles, ArrowRight } from 'lucide-react';
import WordReveal from './WordReveal';

export default function RoiCalculator({ onOpenContact }) {
  const [teamSize, setTeamSize] = useState(15);
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(55);

  const monthlyHoursPerEmp = hoursPerWeek * 4.33;
  const totalMonthlyHoursBefore = teamSize * monthlyHoursPerEmp;
  const hoursSavedPerMonth = Math.round(totalMonthlyHoursBefore * 0.80);
  const annualSavings = Math.round(hoursSavedPerMonth * 12 * hourlyRate);

  return (
    <section id="calculator" className="section-padding calculator-section">
      <div className="section-container">
        <div className="section-header text-center">
          <div className="inline-badge">
            <Sliders size={12} />
            <span>Interactive Financial ROI</span>
          </div>
          <h2 className="section-title">
            <WordReveal text="Calculate Your Automation Savings" delayOffset={0.1} />
          </h2>
          <p className="section-subtitle">
            See how much time and operational budget your team saves by deploying Elevexa AI Agents & web pipelines.
          </p>
        </div>

        <div className="calculator-box">
          {/* Sliders Input Panel */}
          <div className="calculator-inputs">
            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-title">Team Size (Employees)</span>
                <span className="slider-value-badge">{teamSize} Members</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="custom-range-slider"
              />
              <div className="slider-minmax">
                <span>1</span>
                <span>100</span>
              </div>
            </div>

            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-title">Repetitive Tasks per Week / Emp</span>
                <span className="slider-value-badge">{hoursPerWeek} Hours / Wk</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="30" 
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="custom-range-slider"
              />
              <div className="slider-minmax">
                <span>2 hrs</span>
                <span>30 hrs</span>
              </div>
            </div>

            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-title">Average Hourly Rate ($)</span>
                <span className="slider-value-badge">${hourlyRate} / Hr</span>
              </div>
              <input 
                type="range" 
                min="25" 
                max="150" 
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="custom-range-slider"
              />
              <div className="slider-minmax">
                <span>$25</span>
                <span>$150</span>
              </div>
            </div>
          </div>

          {/* Dynamic Results Display Card */}
          <div className="calculator-output-card">
            <div className="output-card-header">
              <Sparkles size={16} />
              <span>ESTIMATED AUTOMATION IMPACT</span>
            </div>

            <div className="output-metrics-grid">
              <div className="metric-box">
                <div className="metric-icon-small">
                  <Clock size={16} />
                </div>
                <div className="metric-content">
                  <span className="metric-number">{hoursSavedPerMonth.toLocaleString()} hrs</span>
                  <span className="metric-label">Monthly Hours Reclaimed</span>
                </div>
              </div>

              <div className="metric-box highlight">
                <div className="metric-icon-small">
                  <TrendingUp size={16} />
                </div>
                <div className="metric-content">
                  <span className="metric-number">${annualSavings.toLocaleString()}</span>
                  <span className="metric-label">Estimated Annual Savings</span>
                </div>
              </div>
            </div>

            <div className="output-guarantee">
              <p>⚡ <strong>80% Average Efficiency Gain</strong> based on Elevexa deployed workflows & custom agentic architectures.</p>
            </div>

            <button className="btn-primary calc-cta-btn" onClick={onOpenContact}>
              <span>Claim Your Free Automation Audit</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
