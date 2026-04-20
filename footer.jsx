import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-col brand">
          <h2>FASIKUN BLOG</h2>
          <p>
            A modern blog sharing insights, tutorials, and stories for curious minds.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>

        {/* LINKS */}
        <div className="footer-col">
          <h3>Explore</h3>
          <a href="#">Home</a>
          <a href="#">Blog</a>
          <a href="#">Categories</a>
          <a href="#">About</a>
        </div>

        {/* CATEGORIES */}
        <div className="footer-col">
          <h3>Categories</h3>
          <a href="#">Technology</a>
          <a href="#">Travel</a>
          <a href="#">Lifestyle</a>
          <a href="#">Business</a>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col newsletter">
          <h3>Subscribe</h3>
          <p>Get the latest posts delivered straight to your inbox.</p>

          <div className="newsletter-box">
            <input type="email" placeholder="Your email" />
            <button><FaEnvelope /></button>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 FASIKUN. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;