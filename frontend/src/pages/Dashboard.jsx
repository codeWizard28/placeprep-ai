import Sidebar from "../components/dashboard/Sidebar";
import "./Dashboard.css";
function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <h1>Welcome to PlacePrep AI</h1>
        <p>Continue your preparation journey.</p>
      </main>
    </div>
  );
}

export default Dashboard;
