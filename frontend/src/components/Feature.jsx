import {
  BrainCircuit,
  CodeXml,
  ClipboardList,
  ChartNoAxesCombined,
  BookOpen,
  LayoutDashboard,
} from "lucide-react";

import FeatureCard from "./FeatureCard";
import "./Features.css";

function Features() {
  const features = [
    {
      id: 1,
      icon: BrainCircuit,
      title: "AI Mock Interview",
      description:
        "Practice realistic interview questions with AI-powered feedback.",
    },
    {
      id: 2,
      icon: CodeXml,
      title: "Technical Practice",
      description: "Strengthen your programming and problem-solving skills.",
    },
    {
      id: 3,
      icon: ClipboardList,
      title: "MCQ Tests",
      description: "Test your technical knowledge with structured assessments.",
    },
    {
      id: 4,
      icon: ChartNoAxesCombined,
      title: "Performance Analytics",
      description: "Track your progress and identify areas for improvement.",
    },
    {
      id: 5,
      icon: BookOpen,
      title: "Learning Resources",
      description:
        "Access organized study materials for placement preparation.",
    },
    {
      id: 6,
      icon: LayoutDashboard,
      title: "Student Dashboard",
      description: "Manage your complete placement preparation journey.",
    },
  ];

  return (
    <section className="features" id="features">
      <div className="features-header">
        <span className="features-label">WHY PLACEPREP AI?</span>

        <h2>Everything You Need to Get Placed</h2>

        <p>One platform for your complete placement preparation journey.</p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Features;
