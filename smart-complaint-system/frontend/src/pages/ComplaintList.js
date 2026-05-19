import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import "./ComplaintList.css";

const CATEGORIES = ["All", "Water Supply", "Electricity", "Roads", "Sanitation", "Other"];
const STATUSES = ["All", "Pending", "In Progress", "Resolved", "Rejected"];

const statusColor = {
  Pending: "#f39c12",
  "In Progress": "#3498db",
  Resolved: "#2ecc71",
  Rejected: "#e74c3c",
};

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [locationSearch, setLocationSearch] = useState("");

  const fetchComplaints = async () => {
    try {
      const res = await api.get("/complaints");
      setComplaints(res.data);
      setFiltered(res.data);
    } catch {
      toast.error("Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, []);

  useEffect(() => {
    let data = [...complaints];
    if (category !== "All") data = data.filter(c => c.category === category);
    if (status !== "All") data = data.filter(c => c.status === status);
    if (locationSearch) data = data.filter(c => c.location.toLowerCase().includes(locationSearch.toLowerCase()));
    setFiltered(data);
  }, [category, status, locationSearch, complaints]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await api.delete(`/complaints/${id}`);
      toast.success("Complaint deleted");
      fetchComplaints();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="list-page">
      <div className="list-header">
        <h2>📋 All Complaints</h2>
        <Link to="/register" className="btn-add">+ New Complaint</Link>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search by location..."
          value={locationSearch}
          onChange={e => setLocationSearch(e.target.value)}
          className="search-input"
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="loader">Loading complaints...</div>
      ) : filtered.length === 0 ? (
        <div className="no-data">No complaints found. <Link to="/register">Register one!</Link></div>
      ) : (
        <div className="complaint-table">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
                <th>AI Priority</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c._id}>
                  <td><Link to={`/complaints/${c._id}`} className="complaint-link">{c.title}</Link></td>
                  <td><span className="badge category">{c.category}</span></td>
                  <td>📍 {c.location}</td>
                  <td>
                    <span className="badge" style={{ background: statusColor[c.status] + "22", color: statusColor[c.status], border: `1px solid ${statusColor[c.status]}` }}>
                      {c.status}
                    </span>
                  </td>
                  <td>{c.aiPriority ? <span className={`priority ${c.aiPriority.toLowerCase()}`}>{c.aiPriority}</span> : <span className="no-ai">—</span>}</td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    <Link to={`/complaints/${c._id}`} className="btn-view">View</Link>
                    <button onClick={() => handleDelete(c._id)} className="btn-delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComplaintList;
