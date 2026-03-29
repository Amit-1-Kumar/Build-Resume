import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📄 Resume Builder
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/builder" className="nav-link">
              Builder
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/templates" className="nav-link">
              Templates
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/preview" className="nav-link">
              Preview
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/auth" className="nav-link nav-btn">
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
