import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🛡️ SmartComplaint</Link>
      </div>
      {user ? (
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/register">New Complaint</Link>
          <Link to="/complaints">All Complaints</Link>
          <span className="nav-user">👤 {user.name}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      ) : (
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
