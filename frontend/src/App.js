import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Lazy load pages for better performance
const Navbar = lazy(() => import("./components/Navbar"));
const Footer = lazy(() => import("./components/Footer"));
const Guide = lazy(() => import("./components/Guide"));
const Home = lazy(() => import("./pages/Home"));
const Upload = lazy(() => import("./pages/Upload"));
const About = lazy(() => import("./pages/About"));
const FraudInfo = lazy(() => import("./pages/FraudInfo"));
const Login = lazy(() => import("./pages/login"));

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="spinner"></div>
    <p className="loading-text">Loading...</p>
  </div>
);

// 404 Not Found Component
const NotFound = () => (
  <div className="not-found-container">
    <div className="not-found-content">
      <h1 className="not-found-title">404</h1>
      <h2 className="not-found-subtitle">Page Not Found</h2>
      <p className="not-found-description">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <a href="/" className="not-found-btn">
        Go Back Home
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Suspense fallback={<LoadingSpinner />}>
          <Navbar />
          <main className="main-content">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/about" element={<About />} />
                <Route path="/fraud-info" element={<FraudInfo />} />
                <Route path="/login" element={<Login />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Guide />
          <Footer />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;