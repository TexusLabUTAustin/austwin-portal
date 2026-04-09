import { Link } from 'react-router-dom';
import './styles.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="nav-logo">
            DT Hub
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/partners/texuslab" className="nav-link">TeXUSLab</Link>
            <Link to="/partners/ut-city-colab" className="nav-link">UT City CoLab</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
