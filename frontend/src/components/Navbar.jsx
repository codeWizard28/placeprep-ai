import "./Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        PlacePrep <span>AI</span>
      </div>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="#features">Features</a>
        <a href="#resources">Resources</a>
        <a href="#about">About</a>
      </div>

      <div className="navbar-actions">
        <a href="/login">Login</a>
        <a href="/register">Get Started</a>
      </div>
    </nav>
  );
}

export default Navbar;
