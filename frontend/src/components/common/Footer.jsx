import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3>StayEase</h3>
          <p>
            Discover comfortable stays, book rooms easily, and manage your
            travel experience with confidence.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div>
            <h4>Support</h4>
            <a href="mailto:support@stayease.com">support@stayease.com</a>
            <a href="tel:+911234567890">+91 12345 67890</a>
            <span>24/7 Customer Support</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} StayEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;