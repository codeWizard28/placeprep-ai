import { ArrowRight } from "lucide-react";

function ResourceCard({ icon: Icon, title, category, description }) {
  return (
    <div className="resource-card">
      <div className="resource-icon">
        <Icon size={28} />
      </div>

      <span className="resource-category">{category}</span>

      <h3>{title}</h3>

      <p>{description}</p>

      <button className="resource-btn" disabled>
        Start Learning
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export default ResourceCard;
