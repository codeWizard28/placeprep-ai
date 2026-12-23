import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        PlacePrep <span>AI</span>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <a href="#features">Features</a>
        <a href="#resources">Resources</a>
        <a href="#about">About</a>
      </div>

      <div className="navbar-actions">
        <Link to="/login">Login</Link>
        <Link to="/register">Get Started</Link>
      </div>
    </nav>
  );
}

export default Navbar;
