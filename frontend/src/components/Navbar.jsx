import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, ShieldCheck, User, LayoutDashboard, Sparkles } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  // LocalStorage ya JWT Token se user status padhein
  const token = localStorage.getItem("token");
  
  // Basic JWT Payload Decode (Role check karne ke liye)
  const getUserRole = () => {
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role; // Assumes your token stores { role: 'admin' | 'student' }
    } catch {
      return null;
    }
  };

  const role = getUserRole();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!token) return null; // Unauthenticated pages par Navbar hide rahega

  return (
    <nav className="bg-slate-900/80 border-b border-slate-800 backdrop-blur-xl sticky top-0 z-50 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to={role === "admin" ? "/admin/dashboard" : "/dashboard"} className="flex items-center gap-2 font-bold text-lg text-white">
          <div className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <span>QuizApp</span>
        </Link>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3">
          {role === "admin" ? (
            <Link
              to="/admin/dashboard"
              className="px-3.5 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Portal
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" /> Student Dashboard
            </Link>
          )}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="px-3.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;