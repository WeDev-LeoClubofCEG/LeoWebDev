import React from 'react';
import './Footer.css';
import facebookIcon from "../assets/facebook.png";
import instagramIcon from "../assets/instagram.jpeg";
import twitterIcon from "../assets/twitter.png";
const Footer = () => {
  return (
    <footer className="footer-section">
      {/* Top Layout: Left = Info, Right = Map */}
      <div className="footer-top">
        {/* Address + Contact + Socials */}
        <div className="footer-column info">
          <h4>Address</h4>
          <p>
            LEO Club of CEG<br />
            College of Engineering Guindy<br />
            Anna University<br />
            Chennai – 600025
          </p>

          <h4>Contact Us</h4>
          <p>leoclub.hr@gmail.com</p>

          <div className="footer-socials">
  <a href="#"><img src={facebookIcon} alt="Facebook" /></a>
  <a href="#"><img src={instagramIcon} alt="Instagram" /></a>
  <a href="#"><img src={twitterIcon} alt="Twitter" /></a>
</div>

        </div>

        {/* Map */}
        <div className="footer-column map">
          <iframe
            title="CEG Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31098.504711104545!2d80.23293469885787!3d13.0108953605914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679f07e7f3a3%3A0x2365eb8c4b54a8b3!2sCollege%20of%20Engineering%2C%20Guindy!5e0!3m2!1sen!2sin!4v1655456745349!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* ✅ Centered Quick Links below both columns */}
      <div className="footer-links-centered">
        <a href="/events">Events</a>
        <a href="/activities">Activities</a>
        <a href="/our-team">Our Team</a>
        <a href="/contact">Contact</a>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>Created & Maintained by Tech Team @ LEO Club of CEG, 2024–2025</p>
        <p>© All Rights Reserved LEO Club of CEG @ 2021.</p>
      </div>
    </footer>
  );
};

export default Footer;
