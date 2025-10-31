import React from "react";

const IconPulse = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 13h4l2-6 4 12 2-6h6" stroke="#667eea" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);

const IconGeo = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22s7-5.333 7-12a7 7 0 10-14 0c0 6.667 7 12 7 12z" stroke="#764ba2" strokeWidth="2" fill="#667eea11"/>
    <circle cx="12" cy="10" r="2" fill="#667eea"/>
  </svg>
);

const IconCard = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="6" width="18" height="12" rx="2" fill="#667eea11" stroke="#667eea"/>
    <rect x="6" y="12" width="6" height="2" fill="#764ba2"/>
  </svg>
);

const IconGift = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="9" width="16" height="10" rx="2" fill="#667eea11" stroke="#667eea"/>
    <path d="M4 12h16" stroke="#764ba2"/>
    <path d="M12 9v10" stroke="#764ba2"/>
  </svg>
);

function FraudInfo() {
  const tips = [
    { title: "Velocity spikes", desc: "Many attempts in short bursts can indicate automated abuse.", Icon: IconPulse },
    { title: "Geolocation mismatch", desc: "IP or device location differs from billing or historical usage.", Icon: IconGeo },
    { title: "Card testing", desc: "Multiple declines followed by a success can suggest testing stolen cards.", Icon: IconCard },
    { title: "High‑risk goods", desc: "Gift cards and instant‑delivery items tend to attract fraud.", Icon: IconGift },
  ];

  return (
    <div className="container">
      {/* Hero */}
      <section className="reveal" style={{ padding: "2rem 0" }}>
        <div className="text-center">
          <h1 className="gradient-text">Spot Fraud Faster</h1>
          <p>Recognize common red flags and apply practical safeguards.</p>
        </div>
      </section>

      {/* Visual tiles */}
      <section className="grid grid-auto mt-3 reveal">
        {tips.map(({ title, desc, Icon }, i) => (
          <div key={i} className="card">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Icon />
              <h3 style={{ margin: 0 }}>{title}</h3>
            </div>
            <p style={{ marginTop: "0.4rem" }}>{desc}</p>
          </div>
        ))}
      </section>

      {/* Split with checklist */}
      <section className="mt-4 reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", alignItems: "center" }}>
        <div className="glass" style={{ minHeight: 260, padding: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="text-center">
            <div className="gradient-text" style={{ fontSize: 28, fontWeight: 800 }}>Defense Layers</div>
            <p style={{ marginTop: 8 }}>Combine rules, machine learning, and manual review.</p>
          </div>
        </div>
        <div className="card">
          <h2>Practical checklist</h2>
          <ul style={{ lineHeight: 1.8, color: "var(--medium-gray)", marginTop: ".5rem" }}>
            <li>Enable two‑factor authentication for admins and payouts</li>
            <li>Use device fingerprinting and velocity limits</li>
            <li>Log chargebacks and iterate on rules</li>
            <li>Set manual‑review thresholds by risk band</li>
          </ul>
        </div>
      </section>

      {/* Do’s and Don’ts */}
      <section className="grid grid-auto-sm mt-4 reveal">
        <div className="card">
          <h3>Do’s</h3>
          <ul style={{ marginTop: 6, lineHeight: 1.8 }}>
            <li>Verify email and phone on suspicious orders</li>
            <li>Cross‑check billing and shipping locations</li>
            <li>Alert on unusually large first orders</li>
          </ul>
        </div>
        <div className="card">
          <h3>Don’ts</h3>
          <ul style={{ marginTop: 6, lineHeight: 1.8 }}>
            <li>Whitelist permanently without periodic review</li>
            <li>Rely on a single rule or threshold</li>
            <li>Ignore failed‑attempt data</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default FraudInfo;
