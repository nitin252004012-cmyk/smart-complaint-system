import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import "./RegisterComplaint.css";

const CATEGORIES = ["Water Supply", "Electricity", "Roads", "Sanitation", "Other"];

const RegisterComplaint = () => {
  const [form, setForm] = useState({
    name: "", email: "", title: "", description: "", category: "", location: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/complaints", form);
      toast.success("Complaint registered successfully!");
      navigate(`/complaints/${res.data.complaint._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to register complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-header">
          <h2>📝 Register New Complaint</h2>
          <p>Fill in the details below to submit your complaint</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Rahul Kumar" required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="rahul@email.com" required />
            </div>
          </div>
          <div className="form-group">
            <label>Complaint Title *</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Brief title of your complaint" required />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe your complaint in detail..." rows={4} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={form.category} onChange={handleChange} required>
                <option value="">-- Select Category --</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g., Ghaziabad" required />
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Submitting..." : "🚀 Submit Complaint"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterComplaint;
