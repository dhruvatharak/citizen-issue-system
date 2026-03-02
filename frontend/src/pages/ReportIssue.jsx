import { useState } from "react";
import { reportIssue } from "../services/issue.service";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ReportIssue = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "General" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login first");
    await reportIssue(form, user.uid);
    navigate("/");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Report an Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input 
          placeholder="Issue Title" className="w-full p-2 border rounded" required
          onChange={e => setForm({...form, title: e.target.value})}
        />
        <select 
          className="w-full p-2 border rounded"
          onChange={e => setForm({...form, category: e.target.value})}
        >
          <option>Pothole</option>
          <option>Water Leakage</option>
          <option>Streetlight</option>
          <option>Waste Management</option>
        </select>
        <textarea 
          placeholder="Detailed description..." className="w-full p-2 border rounded h-32" required
          onChange={e => setForm({...form, description: e.target.value})}
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded font-bold">Submit Report</button>
      </form>
    </div>
  );
};
export default ReportIssue;