import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    in_progress: 0,
    closed: 0,
  });

  // ✅ Check if user is logged in
  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      navigate("/login");
    }
  }, [navigate]);

  // Dummy stats (we'll connect real data later)
  useEffect(() => {
    setStats({
      total: 8,
      open: 3,
      in_progress: 2,
      closed: 3,
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>🎫 TicketFlow Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="stats-section">
        <div className="stat-box total">
          <h3>Total Tickets</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-box open">
          <h3>Open</h3>
          <p>{stats.open}</p>
        </div>
        <div className="stat-box in-progress">
          <h3>In Progress</h3>
          <p>{stats.in_progress}</p>
        </div>
        <div className="stat-box closed">
          <h3>Closed</h3>
          <p>{stats.closed}</p>
        </div>
      </section>

      <footer className="dashboard-footer">
        <p>© 2025 TicketFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Dashboard;
