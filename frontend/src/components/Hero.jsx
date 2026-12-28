import "./Hero.css";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">AI - Powered Placement Preparation</span>
        <h1>
          Prepare Smarter.
          <br />
          <span>Get Placed Faster.</span>
        </h1>

        <p>
          Master technical skills, practice interview questions, and boost your
          confidence with AI-powered placement preparation.
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="primary-btn">
            Get Started Free
          </Link>

          <a href="#resources" className="secondary-btn">
            Explore Resources
          </a>
        </div>
      </div>
    </section>
  );
}
export default Hero;
