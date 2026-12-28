import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", path: "/" },
        { name: "Features", path: "#features" },
        { name: "Resources", path: "#resources" },
        { name: "About Us", path: "#about" },
      ],
    },
    {
      title: "Preparation",
      links: [
        { name: "Technical Practice", path: "/practice", comingSoon: true },
        { name: "MCQ Tests", path: "/tests", comingSoon: true },
        { name: "AI Mock Interview", path: "/interview", comingSoon: true },
        { name: "Learning Resources", path: "/resources", comingSoon: true },
      ],
    },
    {
      title: "Account",
      links: [
        { name: "Login", path: "/login" },
        { name: "Register", path: "/register" },
        { name: "Student Dashboard", path: "/dashboard", comingSoon: true },
      ],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <h2>
            PlacePrep <span>AI</span>
          </h2>

          <p>
            Your intelligent companion for placement preparation. Learn,
            practice and become industry-ready.
          </p>
        </div>

        {/* Navigation Sections */}
        {footerSections.map((section) => (
          <nav
            className="footer-links"
            key={section.title}
            aria-label={section.title}
          >
            <h3>{section.title}</h3>

            <ul>
              {section.links.map((link) => (
                <li key={link.name}>
                  {link.comingSoon ? (
                    <span className="footer-link-disabled">
                      {link.name} (Coming soon)
                    </span>
                  ) : link.path.startsWith("#") ? (
                    <a href={link.path}>{link.name}</a>
                  ) : (
                    <Link to={link.path}>{link.name}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PlacePrep AI. All rights reserved.</p>

        <p>Built for ambitious students.</p>
      </div>
    </footer>
  );
}

export default Footer;
