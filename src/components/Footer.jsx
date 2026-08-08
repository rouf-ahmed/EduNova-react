import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            {/*  Footer Start  */}

<footer className="edunova-footer">
  <div className="edunova-footer-container">
    <div className="edunova-footer-grid">

      {/*  LEFT - Brand  */}
      <div className="edunova-footer-brand">
        <div className="edunova-footer-logo" id="footer-logo">
          <img src="img/icon.jpeg" alt="EduNova" className="edunova-footer-logo-img" />
          <span className="edunova-footer-logo-text">
            <span className="edunova-footer-brand-edu">Edu</span><span className="edunova-footer-brand-nova">Nova</span>
          </span>
        </div>
        <p className="edunova-footer-description">
          EduNova helps students access premium notes, previous year questions, and learning resources in one place.
        </p>
      </div>

      {/*  CENTER 1 - Quick Links  */}
      <div className="edunova-footer-links-group">
        <h4 className="edunova-footer-heading">Quick Links</h4>
        <ul className="edunova-footer-links">
          <li><Link to="/" className="edunova-footer-link"><span className="edunova-footer-link-text">Home</span><span className="edunova-footer-link-underline"></span></Link></li>
          <li><Link to="/about" className="edunova-footer-link"><span className="edunova-footer-link-text">About</span><span className="edunova-footer-link-underline"></span></Link></li>
          <li><Link to="/courses" className="edunova-footer-link"><span className="edunova-footer-link-text">Courses</span><span className="edunova-footer-link-underline"></span></Link></li>
          <li><Link to="/team" className="edunova-footer-link"><span className="edunova-footer-link-text">Our Team</span><span className="edunova-footer-link-underline"></span></Link></li>
          <li><Link to="/testimonial" className="edunova-footer-link"><span className="edunova-footer-link-text">Testimonial</span><span className="edunova-footer-link-underline"></span></Link></li>
          <li><Link to="/contact" className="edunova-footer-link"><span className="edunova-footer-link-text">Contact</span><span className="edunova-footer-link-underline"></span></Link></li>
        </ul>
      </div>

      {/*  CENTER 2 - Resources  */}
      <div className="edunova-footer-links-group">
        <h4 className="edunova-footer-heading">Resources</h4>
        <ul className="edunova-footer-links">
          <li><a href="/privacy-policy" className="edunova-footer-link"><span className="edunova-footer-link-text">Privacy Policy</span><span className="edunova-footer-link-underline"></span></a></li>
          <li><a href="/terms" className="edunova-footer-link"><span className="edunova-footer-link-text">Terms &amp; Conditions</span><span className="edunova-footer-link-underline"></span></a></li>
          <li><a href="/refund-policy" className="edunova-footer-link"><span className="edunova-footer-link-text">Refund Policy</span><span className="edunova-footer-link-underline"></span></a></li>
          <li><a href="/faq" className="edunova-footer-link"><span className="edunova-footer-link-text">FAQ</span><span className="edunova-footer-link-underline"></span></a></li>
        </ul>
      </div>

      {/*  RIGHT - Social  */}
      <div className="edunova-social-links">
        <h4 className="edunova-footer-heading">social-links</h4>
        <a href="https://github.com/rouf-ahmed" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
        <a href="https://www.linkedin.com/in/rouf-ahmed-412a23337/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
        <a href="https://x.com/RoufAhmed341713" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
        <a href="https://www.instagram.com/roufahmed_1" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
      </div>
    </div>

    {/*  Bottom Footer  */}
    <div className="edunova-footer-bottom">
      <div className="edunova-footer-divider"></div>
      <div className="edunova-footer-bottom-content">
        <p className="edunova-footer-edunova-copyright">© 2026 EduNova. All Rights Reserved.</p>
        <div className="edunova-footer-bottom-links">
          <a href="/privacy-policy" className="edunova-footer-bottom-link">Privacy Policy</a>
          <span className="edunova-footer-bottom-separator">•</span>
          <a href="/terms" className="edunova-footer-bottom-link">Terms &amp; Conditions</a>
          <span className="edunova-footer-bottom-separator">•</span>
          <a href="/refund-policy" className="edunova-footer-bottom-link">Refund Policy</a>
        </div>
      </div>
    </div>
  </div>
</footer>
    {/*  Footer End  */}
        </>
    );
};

export default Footer;