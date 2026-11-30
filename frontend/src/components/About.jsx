import { Target, Eye, Rocket, CircleCheck } from "lucide-react";

import "./About.css";

function About() {
  const values = [
    {
      id: 1,
      icon: Target,
      title: "Our Mission",
      description:
        "Make placement preparation accessible, structured and effective for every student.",
    },
    {
      id: 2,
      icon: Eye,
      title: "Our Vision",
      description:
        "Empower students to become confident and industry-ready professionals.",
    },
    {
      id: 3,
      icon: Rocket,
      title: "Our Approach",
      description:
        "Learn, practice, evaluate and improve through personalized preparation.",
    },
  ];

  const benefits = [
    "Student-focused learning",
    "AI-powered preparation",
    "Career-oriented development",
    "Continuous skill improvement",
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left Section */}
        <div className="about-content">
          <span className="about-label">ABOUT PLACEPREP AI</span>

          <h2>
            Bridging the Gap Between Education and <span>Employment.</span>
          </h2>

          <p>
            PlacePrep AI brings technical learning, interview preparation and
            performance tracking together in one intelligent platform.
          </p>

          <p>
            Our goal is to help students overcome placement challenges and
            become confident, skilled and industry-ready professionals.
          </p>

          <ul className="about-benefits">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <CircleCheck size={20} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section */}
        <div className="about-values">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div className="about-card" key={value.id}>
                <div className="about-icon">
                  <Icon size={26} />
                </div>

                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
