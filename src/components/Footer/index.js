import './styles.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-text">
            Digital Twin Hub - Connecting climate, energy, and infrastructure insights
          </p>
          <div className="footer-links">
            <button className="footer-link">Privacy</button>
            <button className="footer-link">Terms</button>
            <button className="footer-link">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
