import React from "react";

function Footer() {
  return (
    <footer style={{ marginTop: "auto", padding: "1.25rem 1rem", background: "rgba(26,26,46,0.95)", color: "#fff" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ opacity: 0.9 }}>© {new Date().getFullYear()} FraudGuard</div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <a href="/about" style={{ color: "#fff" }}>About</a>
          <a href="/fraud-info" style={{ color: "#fff" }}>Fraud Info</a>
          <a href="/upload" style={{ color: "#fff" }}>Upload</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
