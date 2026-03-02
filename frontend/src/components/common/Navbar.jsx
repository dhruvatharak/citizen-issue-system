import { useAuth } from "../../context/AuthContext";
import { LayoutDashboard, PlusCircle, LogOut, LogIn, UserPlus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.02]">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200 group-hover:rotate-6 transition-transform">
            <LayoutDashboard size={22} className="text-white" />
          </div>
          <span className="font-black text-2xl tracking-tight text-slate-800">
            SmartCity<span className="text-indigo-600">Fix</span>
          </span>
        </Link>

        {/* Right Side Items */}
        <div className="flex items-center gap-3 sm:gap-6">
          
          {/* Dashboard Link (Visible to all) */}
          <Link 
            to="/" 
            className={`hidden sm:block font-bold transition-colors ${
              isActive('/') ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'
            }`}
          >
            Dashboard
          </Link>

          {user ? (
            /* --- LOGGED IN VIEW --- */
            <div className="flex items-center gap-3 sm:gap-6 border-l border-slate-100 pl-4 sm:pl-6">
              
              {/* User Profile Info (Desktop Only) */}
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest font-black text-slate-400">Citizen</span>
                <span className="text-sm font-bold text-slate-700">
                  {user.email?.split('@')[0]}
                </span>
              </div>

              {/* Action Button */}
              <Link
                to="/report"
                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 font-bold text-sm"
              >
                <PlusCircle size={18} />
                <span className="hidden sm:inline">Report Issue</span>
              </Link>

              {/* Logout Button */}
              <button
                onClick={logout}
                title="Logout"
                className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            /* --- LOGGED OUT VIEW --- */
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-bold px-4 py-2 transition-colors rounded-xl hover:bg-slate-50"
              >
                <LogIn size={18} className="sm:hidden" />
                <span className="hidden sm:inline">Login</span>
              </Link>
              
              <Link
                to="/signup"
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200 active:scale-95"
              >
                Join Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;