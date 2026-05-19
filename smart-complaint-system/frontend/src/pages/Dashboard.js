import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/complaints");
        const complaints = res.data;
        setStats({
          total: complaints.length,
          pending: complaints.filter(c => c.status === "Pending").length,
          inProgress: complaints.filter(c => c.status === "In Progress").length,
          resolved: complaints.filter(c => c.status === "Resolved").length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1>Welcome, {user?.name} 👋</h1>
        <p>Smart AI-Powered Complaint Management System</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Complaints</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card progress">
          <div className="stat-icon">🔄</div>
          <div className="stat-info">
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>
        <div className="stat-card resolved">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.resolved}</h3>
            <p>Resolved</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-cards">
          <Link to="/register" className="action-card">
            <span>📝</span>
            <h3>Register Complaint</h3>
            <p>Submit a new complaint</p>
          </Link>
          <Link to="/complaints" className="action-card">
            <span>📊</span>
            <h3>View Complaints</h3>
            <p>Track all complaints</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
