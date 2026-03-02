import { useState, useEffect } from "react";
import { subscribeToIssues } from "../services/issue.service"; 
import IssueCard from "../components/issues/IssueCard";
import { Filter, Layers } from "lucide-react";

const Home = () => {
  const [issues, setIssues] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");

  useEffect(() => {
    const unsubscribe = subscribeToIssues(setIssues);
    return () => unsubscribe();
  }, []);

  const filteredIssues = issues.filter(issue => 
    activeFilter === "ALL" ? true : issue.status === activeFilter
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest">
            <Layers size={16} />
            Live Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Community Watch
          </h1>
          <p className="text-slate-500 text-lg font-medium">
            Track and monitor urban improvements in real-time.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
          {['ALL', 'PENDING', 'IN_PROGRESS', 'RESOLVED'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all duration-200 ${
                activeFilter === filter 
                ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {filter.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredIssues.map(issue => (
          <IssueCard key={issue.id} issue={issue} />
        ))}

        {/* Empty State */}
        {filteredIssues.length === 0 && (
          <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <div className="bg-slate-50 inline-flex p-8 rounded-full mb-6">
              <Filter className="text-slate-200" size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No issues found</h3>
            <p className="text-slate-400 mt-1">There are currently no reports in the "{activeFilter}" category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;