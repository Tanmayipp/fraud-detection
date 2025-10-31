import React, { useEffect, useState } from "react";
import "./Home.css";

const HeroIllustration = () => (
  <svg width="100%" height="100%" viewBox="0 0 600 400" aria-hidden="true">
    <defs>
      <radialGradient id="mA" cx="20%" cy="20%" r="60%">
        <stop offset="0%" stopColor="#f093fb" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#f093fb" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="mB" cx="80%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#667eea" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#667eea" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="mC" cx="40%" cy="80%" r="60%">
        <stop offset="0%" stopColor="#764ba2" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#764ba2" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="600" height="400" fill="#ffffff" />
    <rect x="0" y="0" width="600" height="400" fill="url(#mA)" />
    <rect x="0" y="0" width="600" height="400" fill="url(#mB)" />
    <rect x="0" y="0" width="600" height="400" fill="url(#mC)" />
    <g opacity="0.25">
      <circle cx="140" cy="90" r="70" fill="#ffffff" />
      <circle cx="220" cy="160" r="50" fill="#ffffff" />
      <circle cx="340" cy="110" r="40" fill="#ffffff" />
    </g>
  </svg>
);

function Home() {
  const [hasImage, setHasImage] = useState(true);
  useEffect(() => {
    const img = new Image();
    img.src = process.env.PUBLIC_URL + "/hero.png";
    img.onload = () => setHasImage(true);
    img.onerror = () => setHasImage(false);
  }, []);

  return (
    <div className="home container reveal">
      {/* Hero split */}
      <section className="hero-grid">
        <div className="hero-left">
          <div className="badge">New • ML‑powered fraud insights</div>
          <h1 className="gradient-text">Detect fraud, faster.</h1>
          <p>
            Upload transactions and get instant, explainable risk scores. Move from guesswork to confident decisions.
          </p>
          <div className="cta-row">
            <a href="/upload" className="btn btn-primary">Get Started</a>
          </div>
          <div className="stats">
            <div className="stat gcard">
              <div className="stat-value">&lt; 50 ms</div>
              <div className="stat-label">Median latency</div>
            </div>
            <div className="stat gcard">
              <div className="stat-value">98.7%</div>
              <div className="stat-label">Sample precision</div>
            </div>
            <div className="stat gcard">
              <div className="stat-value">3 steps</div>
              <div className="stat-label">From data to decision</div>
            </div>
          </div>
        </div>
        <div className="hero-right">
          {hasImage ? (
            <img className="hero-img" src={process.env.PUBLIC_URL + "/hero.png"} alt="Fraud detection illustration" />
          ) : (
            <HeroIllustration />
          )}
        </div>
      </section>

      {/* How it works – flowchart */}
      <section className="section flowchart">
        <h2 className="text-center">How it works</h2>
        <div className="flow-wrap">
          <div className="node n1">
            <div className="node-title">1. Prepare</div>
            <div className="node-desc">CSV export or API connection</div>
          </div>
          <svg className="arrow" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="aw1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
            <path d="M0 6 H90" stroke="url(#aw1)" strokeWidth="3" fill="none" />
            <path d="M90 2 L100 6 L90 10 Z" fill="url(#aw1)" />
          </svg>
          <div className="node n2">
            <div className="node-title">2. Predict</div>
            <div className="node-desc">Risk score + confidence</div>
          </div>
          <svg className="arrow" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6 H90" stroke="url(#aw1)" strokeWidth="3" fill="none" />
            <path d="M90 2 L100 6 L90 10 Z" fill="url(#aw1)" />
          </svg>
          <div className="node n3">
            <div className="node-title">3. Review</div>
            <div className="node-desc">Auto‑approve or manual review</div>
          </div>
          <svg className="arrow" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6 H90" stroke="url(#aw1)" strokeWidth="3" fill="none" />
            <path d="M90 2 L100 6 L90 10 Z" fill="url(#aw1)" />
          </svg>
          <div className="node n4">
            <div className="node-title">4. Improve</div>
            <div className="node-desc">Tune thresholds and rules</div>
          </div>
        </div>
        <div className="cta-row" style={{ marginTop: "1rem" }}>
          <a href="/fraud-info" className="btn btn-secondary">Learn More</a>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section testimonial gcard">
        <p className="quote">“FraudGuard helped us cut disputes while speeding up reviews. The confidence scores made approvals simple.”</p>
        <div className="byline">— Ops Lead, Fintech merchant</div>
      </section>
    </div>
  );
}

export default Home;
