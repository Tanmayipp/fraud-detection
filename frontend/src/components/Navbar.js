import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Check if link is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">FraudGuard</span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <li className="navbar-item">
            <Link
              to="/"
              className={`navbar-link ${isActive("/") ? "active" : ""}`}
            >
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/upload"
              className={`navbar-link ${isActive("/upload") ? "active" : ""}`}
            >
              Upload
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/fraud-info"
              className={`navbar-link ${isActive("/fraud-info") ? "active" : ""}`}
            >
              Fraud Info
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/about"
              className={`navbar-link ${isActive("/about") ? "active" : ""}`}
            >
              About
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/login"
              className={`navbar-link ${isActive("/login") ? "active" : ""}`}
            >
              Login
            </Link>
          </li>
        </ul>

        {/* Call to Action Button */}
        <div className="navbar-cta">
          <Link to="/upload" className="cta-button">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`navbar-toggle ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="toggle-bar"></span>
          <span className="toggle-bar"></span>
          <span className="toggle-bar"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;