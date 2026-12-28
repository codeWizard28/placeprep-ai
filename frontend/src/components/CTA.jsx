import { Rocket, ArrowRight, CircleCheck } from "lucide-react";
import { Link } from "react-router-dom";
import "./CTA.css";

function CTA() {
  const benefits = [
    "Free to get started",
    "Student focused",
    "AI-powered learning",
  ];

  return (
    <section className="cta" id="cta">
      <div className="cta-container">
        <div className="cta-content">
          <div className="cta-icon">
            <Rocket size={32} />
          </div>

          <span className="cta-label">YOUR FUTURE STARTS HERE</span>

          <h2>
            Ready to Take the Next Step in Your <span>Career?</span>
          </h2>

          <p>
            Start building your skills, strengthen your confidence and prepare
            for your dream job with PlacePrep AI.
          </p>

          <div className="cta-buttons">
            <Link to="/register" className="cta-primary">
              Start Your Preparation
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="cta-benefits">
            {benefits.map((benefit) => (
              <div className="cta-benefit" key={benefit}>
                <CircleCheck size={16} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
