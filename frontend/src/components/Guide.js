import React, { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Guide.css";

const MascotVector = () => (
  <svg width="44" height="64" viewBox="0 0 64 96" aria-hidden="true">
    <defs>
      <linearGradient id="m1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#667eea"/>
        <stop offset="100%" stopColor="#764ba2"/>
      </linearGradient>
    </defs>
    {/* Head */}
    <circle cx="32" cy="20" r="10" fill="url(#m1)"/>
    {/* Body */}
    <path d="M20 36c0-4 3.2-6 12-6s12 2 12 6v18c0 6-6 10-12 10s-12-4-12-10V36z" fill="#ffffff" stroke="#667eea"/>
    {/* Arms */}
    <path d="M20 42c-6 2-8 6-8 10" stroke="#764ba2" strokeWidth="3" strokeLinecap="round"/>
    <path d="M44 42c6 2 8 6 8 10" stroke="#764ba2" strokeWidth="3" strokeLinecap="round"/>
    {/* Shadow */}
    <ellipse cx="32" cy="84" rx="14" ry="4" fill="#000" opacity="0.08"/>
  </svg>
);

const scripts = {
  "/": [
    { title: "Welcome", text: "Analyze transactions and get instant risk insights." },
    { title: "Next step", text: "Upload a CSV on the Upload page to see predictions." },
  ],
  "/upload": [
    { title: "Upload CSV", text: "Choose your CSV and click Upload and Predict." },
    { title: "Results", text: "Review predictions and confidence scores in the table." },
  ],
  "/about": [
    { title: "About", text: "See why FraudGuard focuses on speed, clarity, and security." },
  ],
  "/fraud-info": [
    { title: "Best practices", text: "Scan quick tips, checklists, and Do’s and Don’ts." },
  ],
  "/login": [
    { title: "Login", text: "Sign in to access protected features and settings." },
  ],
};

function Guide() {
  const location = useLocation();
  const steps = useMemo(() => scripts[location.pathname] || scripts["/"] , [location.pathname]);
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [hasMascotImage, setHasMascotImage] = useState(true);

  useEffect(() => {
    setIndex(0);
  }, [location.pathname]);

  useEffect(() => {
    const img = new Image();
    img.src = process.env.PUBLIC_URL + "/mascot.jpg";
    img.onload = () => setHasMascotImage(true);
    img.onerror = () => setHasMascotImage(false);
  }, []);

  if (hidden) return null;

  const { title, text } = steps[Math.min(index, steps.length - 1)];

  return (
    <div className="guide" role="region" aria-label="Page guide">
      <div className="guide-bubble">
        <div className="guide-title">{title}</div>
        <div className="guide-text">{text}</div>
        <div className="guide-actions">
          <button className="guide-btn ghost" onClick={() => setHidden(true)}>Dismiss</button>
          {index < steps.length - 1 ? (
            <button className="guide-btn primary" onClick={() => setIndex(index + 1)}>Next</button>
          ) : (
            <button className="guide-btn primary" onClick={() => setHidden(true)}>Done</button>
          )}
        </div>
      </div>
      <div className="guide-avatar">
        {hasMascotImage ? (
          <img src={process.env.PUBLIC_URL + "/mascot.jpg"} alt="Guide mascot" />
        ) : (
          <MascotVector />
        )}
      </div>
    </div>
  );
}

export default Guide;
