import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>FitForce</h3>
          <p>Your ultimate fitness partner for a healthier lifestyle</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#trainers">Trainers</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#contact">Personal Training</a></li>
            <li><a href="#contact">Group Classes</a></li>
            <li><a href="#contact">Nutrition Plans</a></li>
            <li><a href="#contact">Online Coaching</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+1234567890">+1 (555) 123-4567</a></li>
            <li><a href="mailto:info@fitforce.com">info@fitforce.com</a></li>
            <li>123 Fitness St, City</li>
            <li>Available 24/7</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} FitForce. All rights reserved.</p>
      </div>
    </footer>
  )
}
