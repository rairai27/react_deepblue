import { Waves } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand footer-brand-link">
            <span className="brand-icon">
              <Waves size={16} />
            </span>
            <span className="brand-text">DeepBlue</span>
          </a>

          <p>
            Dedicated to exploring and preserving the wonders of our oceans.
            Education, insights, and protection.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#marine-life">Marine Life</a>
          <a href="#conservation">Conservation</a>
          <a href="#expeditions">Expeditions</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-column">
          <h4>Connect</h4>
          <a href="#newsletter">Contact</a>
          <a href="#newsletter">Write for Us</a>
          <a href="#newsletter">Privacy Policy</a>
          <a href="#newsletter">Terms of Service</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2025 DeepBlue Blog. All rights reserved.</p>
        <span>Made with 💙 for the ocean</span>
      </div>
    </footer>
  );
};

export default Footer;