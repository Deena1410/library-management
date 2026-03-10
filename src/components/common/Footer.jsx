import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer text-center text-lg-start mt-auto">
      <div className="container p-4">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">LibraryMS</h5>
            <p>Your modern solution for efficient school library management.</p>
          </div>
          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Quick Links</h5>
            <ul className="list-unstyled mb-0">
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/catalog">Book Catalog</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact</h5>
            <ul className="list-unstyled">
              <li><FaMapMarkerAlt className="me-2" /> 123 Library St, Booksville</li>
              <li><FaPhone className="me-2" /> +91 6369134179</li>
              <li><FaEnvelope className="me-2" /> kkdeena2001@gmail.com</li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Follow Us</h5>
            <div className="social-icons d-flex gap-3">
              <a href="#" className="text-white"><FaFacebookF /></a>
              <a href="https://www.linkedin.com/in/kkdeena2001" className="text-white"><FaLinkedinIn /></a>
              <a href="https://www.instagram.com/the_deena._?igsh=a3JkNDE1ZXJ4dzZt" className="text-white"><FaInstagram /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
        © 2026 DEENA. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;