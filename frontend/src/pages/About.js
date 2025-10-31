import React from "react";

const IconBolt = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13 3L4 14h6l-1 7 9-11h-6l1-7z" fill="url(#g1)"/>
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#667eea"/>
        <stop offset="1" stopColor="#764ba2"/>
      </linearGradient>
    </defs>
  </svg>
);

const IconLens = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6" stroke="#667eea" strokeWidth="2"/>
    <path d="M20 20l-4-4" stroke="#764ba2" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IconLock = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="5" y="10" width="14" height="10" rx="2" fill="#667eea22" stroke="#667eea"/>
    <path d="M8 10V8a4 4 0 118 0v2" stroke="#764ba2" strokeWidth="2"/>
  </svg>
);

function About() {
  return (
    <div className="container">
      {/* Hero */}
      <section className="reveal" style={{ padding: "2rem 0" }}>
        <div className="text-center">
          <h1 className="gradient-text">Meet FraudGuard</h1>
          <p>Modern fraud prevention that is fast, explainable, and easy to use.</p>
        </div>
      </section>

      {/* Feature Tiles */}
      <section className="grid grid-auto mt-3 reveal">
        <div className="card text-center">
          <div style={{ display: "flex", justifyContent: "center" }}><IconBolt /></div>
          <h3 style={{ marginTop: ".6rem" }}>Real‑time</h3>
          <p>Instant risk scoring for every transaction.</p>
        </div>
        <div className="card text-center">
          <div style={{ display: "flex", justifyContent: "center" }}><IconLens /></div>
          <h3 style={{ marginTop: ".6rem" }}>Explainable</h3>
          <p>Understand which signals drive the decision.</p>
        </div>
        <div className="card text-center">
          <div style={{ display: "flex", justifyContent: "center" }}><IconLock /></div>
          <h3 style={{ marginTop: ".6rem" }}>Secure</h3>
          <p>Best practices across data handling and access control.</p>
        </div>
      </section>

      {/* Split Section */}
      <section className="mt-4 reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", alignItems: "center" }}>
        <div className="card">
          <h2 className="gradient-text">Why FraudGuard?</h2>
          <p>
            Reduce chargebacks, increase trust, and keep your team focused on customers — not manual reviews.
          </p>
          <ul style={{ lineHeight: 1.8, color: "var(--medium-gray)", marginTop: ".5rem" }}>
            <li>Adaptive models tuned to your data</li>
            <li>Human‑readable scores and insights</li>
            <li>Use batch CSVs today, add real‑time APIs later</li>
          </ul>
        </div>
        <div className="glass" style={{ minHeight: 260, padding: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="text-center">
            <div className="gradient-text" style={{ fontSize: 28, fontWeight: 800 }}>Risk Dashboard</div>
            <p style={{ marginTop: 8 }}>Visual insights, key signals, and trends.</p>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="grid grid-auto-sm mt-4 reveal">
        <div className="glass" style={{ padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }} className="gradient-text">98.7%</div>
          <div style={{ opacity: 0.8 }}>Sample precision</div>
        </div>
        <div className="glass" style={{ padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }} className="gradient-text">&lt; 50 ms</div>
          <div style={{ opacity: 0.8 }}>Median scoring time</div>
        </div>
        <div className="glass" style={{ padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800 }} className="gradient-text">Fewer disputes</div>
          <div style={{ opacity: 0.8 }}>Lower chargeback rates</div>
        </div>
      </section>

      {/* Compact FAQ */}
      <section className="mt-4 reveal">
        <h2 className="text-center">FAQs</h2>
        <div className="grid grid-auto-sm mt-2">
          <div className="card">
            <h4>How are risk scores generated?</h4>
            <p>We combine engineered features with ML models to output a score and a confidence level.</p>
          </div>
          <div className="card">
            <h4>Can we review edge cases?</h4>
            <p>Yes. Configure thresholds for manual review and export flagged rows.</p>
          </div>
          <div className="card">
            <h4>Do we need the API to start?</h4>
            <p>No. Start with CSV uploads and add the API for real‑time use when ready.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

