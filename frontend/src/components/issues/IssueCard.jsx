import { useAuth } from "../../context/AuthContext";
import { updateIssueStatus } from "../../services/issue.service";
import { CheckCircle, Clock, AlertCircle, Tag, Calendar } from "lucide-react";

const IssueCard = ({ issue }) => {
  const { isAdmin } = useAuth();

  const handleStatusChange = async (e) => {
    try {
      await updateIssueStatus(issue.id, e.target.value);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'RESOLVED': 
        return { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: <CheckCircle size={14}/> };
      case 'IN_PROGRESS': 
        return { color: 'bg-blue-50 text-blue-700 border-blue-100', icon: <AlertCircle size={14}/> };
      default: 
        return { color: 'bg-amber-50 text-amber-700 border-amber-100', icon: <Clock size={14}/> };
    }
  };

  const config = getStatusConfig(issue.status);

  return (
    <div className="group bg-white border border-slate-100 rounded-[2rem] p-6 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300">
      <div className="flex justify-between items-start mb-5">
        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${config.color}`}>
          {config.icon}
          {issue.status || 'PENDING'}
        </span>

        {isAdmin && (
          <select 
            value={issue.status || 'PENDING'} 
            onChange={handleStatusChange}
            className="text-[11px] font-bold bg-slate-50 border-slate-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="PENDING">Set Pending</option>
            <option value="IN_PROGRESS">Set In Progress</option>
            <option value="RESOLVED">Set Resolved</option>
          </select>
        )}
      </div>

      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
        {issue.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
        {issue.description}
      </p>

      <div className="flex items-center justify-between pt-5 border-t border-slate-50">
        <div className="flex items-center gap-2 text-slate-400">
          <Tag size={14} className="text-indigo-400" />
          <span className="text-xs font-bold uppercase tracking-tighter">{issue.category}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <Calendar size={14} />
          <span className="text-[11px] font-medium">
            {new Date(issue.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default IssueCard;