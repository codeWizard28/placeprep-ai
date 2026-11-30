import { useState } from "react";

import { Coffee, CodeXml, Network, Database, Calculator } from "lucide-react";

import ResourceCard from "./ResourceCard";
import "./Resources.css";

function Resources() {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Programming", "DSA", "Database", "Aptitude"];

  const resources = [
    {
      id: 1,
      icon: Coffee,
      title: "Java",
      category: "Programming",
      description: "Learn OOP, core Java and programming fundamentals.",
    },
    {
      id: 2,
      icon: CodeXml,
      title: "JavaScript",
      category: "Programming",
      description: "Master ES6+, DOM and asynchronous JavaScript.",
    },
    {
      id: 3,
      icon: Network,
      title: "Data Structures",
      category: "DSA",
      description: "Learn arrays, trees, graphs and algorithms.",
    },
    {
      id: 4,
      icon: Database,
      title: "SQL & DBMS",
      category: "Database",
      description: "Master queries and database fundamentals.",
    },
    {
      id: 5,
      icon: Calculator,
      title: "Quantitative Aptitude",
      category: "Aptitude",
      description: "Improve mathematical and logical reasoning.",
    },
    {
      id: 6,
      icon: CodeXml,
      title: "C++",
      category: "Programming",
      description: "Learn C++ programming and object-oriented concepts.",
    },
  ];

  const filteredResources = resources.filter(
    (resource) => category === "All" || resource.category === category,
  );

  return (
    <section className="resources" id="resources">
      <div className="resources-header">
        <span>LEARNING RESOURCES</span>

        <h2>Master the Skills That Matter</h2>

        <p>
          Build your knowledge with structured placement preparation resources.
        </p>
      </div>

      <div className="resource-filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="resources-grid">
        {filteredResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            icon={resource.icon}
            title={resource.title}
            category={resource.category}
            description={resource.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Resources;
