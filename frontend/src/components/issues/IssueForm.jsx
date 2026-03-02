import { useState } from "react";
import { reportIssue } from "../../services/issue.service";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const IssueForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "", category: "Roads" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login first");
    setLoading(true);
    await reportIssue(formData, user.uid);
    setLoading(false);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">Issue Title</label>
        <input 
          required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="e.g. Broken Streetlight on Main St."
          onChange={e => setFormData({...formData, title: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
        <select 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={e => setFormData({...formData, category: e.target.value})}
        >
          <option>Roads & Potholes</option>
          <option>Electricity & Lighting</option>
          <option>Water & Sewage</option>
          <option>Waste Management</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
        <textarea 
          required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none h-32"
          placeholder="Describe the issue in detail..."
          onChange={e => setFormData({...formData, description: e.target.value})}
        />
      </div>
      <button 
        disabled={loading}
        className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        {loading ? "Submitting..." : "Submit Report"}
      </button>
    </form>
  );
};
export default IssueForm;