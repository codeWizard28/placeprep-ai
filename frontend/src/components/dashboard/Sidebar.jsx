import "./Sidebar.css";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Code,
  ClipboardList,
  BrainCircuit,
  ChartNoAxesCombined,
  User,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      available: true,
    },
    { name: "Learning Resources", path: "/resources", icon: BookOpen },
    { name: "Practice Questions", path: "/practice", icon: Code },
    { name: "MCQ Tests", path: "/tests", icon: ClipboardList },
    { name: "AI Mock Interview", path: "/interview", icon: BrainCircuit },
    {
      name: "Performance Analytics",
      path: "/analytics",
      icon: ChartNoAxesCombined,
    },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <aside className="dashboard-sidebar">
      <Link to="/" className="sidebar-logo">
        PlacePrep <span>AI</span>
      </Link>

      <nav className="sidebar-navigation" aria-label="Student navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return item.available ? (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          ) : (
            <span
              key={item.path}
              className="sidebar-link disabled"
              aria-disabled="true"
              title="Coming soon"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </span>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
