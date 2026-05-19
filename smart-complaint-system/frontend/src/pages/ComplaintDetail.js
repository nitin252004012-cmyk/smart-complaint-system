import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import "./ComplaintDetail.css";

const STATUSES = ["Pending", "In Progress", "Resolved", "Rejected"];

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState("");
  const [updating, setUpdating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await api.get(`/complaints/${id}`);
        setComplaint(res.data);
        setNewStatus(res.data.status);
      } catch {
        toast.error("Failed to load complaint");
        navigate("/complaints");
      } finally {
        setLoading(false);
      }
    };
    fetchComplaint();
  }, [id, navigate]);

  const handleStatusUpdate = async () => {
    setUpdating(true);
    try {
      const res = await api.put(`/complaints/${id}`, { status: newStatus });
      setComplaint(res.data.complaint);
      toast.success("Status updated!");
    } catch {
      toast.error("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  const handleAIAnalysis = async () => {
    setAnalyzing(true);
    try {
      const res = await api.post("/ai/analyze", { complaintId: id });
      setComplaint(res.data.complaint);
      toast.success("AI analysis complete! 🤖");
    } catch (err) {
      toast.error(err.response?.data?.message || "AI analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) return <div className="loader">Loading...</div>;
  if (!complaint) return null;

  const priorityColors = {
    Low: "#2ecc71", Medium: "#f39c12", High: "#e67e22", Critical: "#e74c3c"
  };

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)} className="btn-back">← Back</button>

      <div className="detail-card">
        <div className="detail-header">
          <div>
            <h2>{complaint.title}</h2>
            <div className="meta">
              <span>📂 {complaint.category}</span>
              <span>📍 {complaint.location}</span>
              <span>📅 {new Date(complaint.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <span className={`status-badge status-${complaint.status.replace(" ", "-").toLowerCase()}`}>
            {complaint.status}
          </span>
        </div>

        <div className="detail-body">
          <div className="section">
            <h3>Complaint Details</h3>
            <div className="info-grid">
              <div><label>Name</label><p>{complaint.name}</p></div>
              <div><label>Email</label><p>{complaint.email}</p></div>
            </div>
            <div>
              <label>Description</label>
              <p className="description-text">{complaint.description}</p>
            </div>
          </div>

          <div className="section">
            <h3>Update Status</h3>
            <div className="status-update">
              <select value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button onClick={handleStatusUpdate} disabled={updating} className="btn-update">
                {updating ? "Updating..." : "Update"}
              </button>
            </div>
          </div>

          <div className="section ai-section">
            <div className="ai-section-header">
              <h3>🤖 AI Analysis</h3>
              <button onClick={handleAIAnalysis} disabled={analyzing} className="btn-analyze">
                {analyzing ? "Analyzing..." : complaint.aiPriority ? "Re-Analyze" : "Run AI Analysis"}
              </button>
            </div>

            {complaint.aiPriority ? (
              <div className="ai-results">
                <div className="ai-card priority-card">
                  <label>Priority Level</label>
                  <span className="priority-badge" style={{ background: priorityColors[complaint.aiPriority] }}>
                    {complaint.aiPriority}
                  </span>
                </div>
                <div className="ai-card">
                  <label>Responsible Department</label>
                  <p>🏢 {complaint.aiDepartment}</p>
                </div>
                <div className="ai-card full-width">
                  <label>AI Summary</label>
                  <p>{complaint.aiSummary}</p>
                </div>
                <div className="ai-card full-width response-card">
                  <label>Auto-Generated Response</label>
                  <p className="auto-response">💬 {complaint.aiResponse}</p>
                </div>
              </div>
            ) : (
              <div className="no-ai-msg">
                <p>AI analysis not yet performed. Click "Run AI Analysis" to get insights.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
