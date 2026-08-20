import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { 
  Trophy, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  BarChart2, 
  Sparkles, 
  BookOpen, 
  Flame,
  AlertCircle
} from "lucide-react";

const StudentDashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token"); // adjust if you store token under a different key
      const response = await axios.get("http://localhost:5000/api/student/quizzes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // API return: { quizzes: [...] }
      if (response.data && response.data.quizzes) {
        setQuizzes(response.data.quizzes);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load quizzes");
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: "Completed", value: "12", icon: CheckCircle2, color: "from-emerald-500 to-teal-600" },
    { label: "Avg Score", value: "88%", icon: BarChart2, color: "from-blue-500 to-indigo-600" },
    { label: "Current Streak", value: "5 Days", icon: Flame, color: "from-amber-500 to-orange-600" },
    { label: "Global Rank", value: "#42", icon: Trophy, color: "from-purple-500 to-pink-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        
        {/* Header Banner */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Ready to learn
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Welcome back, Champ! 👋
            </h1>
            <p className="text-slate-400 mt-2 text-sm sm:text-base">
              Test your knowledge and climb the leaderboard today.
            </p>
          </div>
          
          <button 
            onClick={() => navigate("/leaderboard")}
            className="self-start md:self-auto px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-2xl shadow-lg shadow-indigo-500/25 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            View Analytics
          </button>
        </header>

        {/* Quick Stats Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
                  <stat.icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{stat.value}</div>
            </div>
          ))}
        </section>

        {/* Available Quizzes Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Available Quizzes</h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">Updated live</span>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Quizzes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Loading State (Skeletons) */}
            {loading && Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 animate-pulse">
                <div className="flex justify-between items-center mb-4">
                  <div className="h-5 w-16 bg-slate-800 rounded-md" />
                  <div className="h-4 w-16 bg-slate-800 rounded-md" />
                </div>
                <div className="h-6 w-3/4 bg-slate-800 rounded-md mb-3" />
                <div className="h-4 w-full bg-slate-800 rounded-md mb-2" />
                <div className="h-4 w-2/3 bg-slate-800 rounded-md mb-6" />
                <div className="pt-4 border-t border-slate-800/80 flex justify-between items-center">
                  <div className="h-4 w-20 bg-slate-800 rounded-md" />
                  <div className="h-4 w-16 bg-slate-800 rounded-md" />
                </div>
              </div>
            ))}

            {/* Quizzes Data Cards */}
            {!loading && quizzes.length > 0 && quizzes.map((quiz) => (
              <div 
                key={quiz._id}
                className="group relative bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Active
                    </span>
                    <div className="flex items-center text-slate-400 text-xs font-medium gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{quiz.duration || 15} Mins</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors duration-200">
                    {quiz.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                    {quiz.description || "No description provided."}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Created: {new Date(quiz.createdAt).toLocaleDateString()}
                  </span>
                  <button 
                    onClick={() => navigate(`/quiz/${quiz._id}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 group-hover:translate-x-1 transition-all duration-200 cursor-pointer"
                  >
                    Start Quiz <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {/* Empty State */}
            {!loading && quizzes.length === 0 && (
              <div className="col-span-full bg-slate-900/30 border border-dashed border-slate-800 rounded-3xl p-12 text-center">
                <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-slate-300">No active quizzes right now</h3>
                <p className="text-slate-500 text-xs mt-1">Check back later or ask your instructor to publish one.</p>
              </div>
            )}

          </div>
        </section>

      </div>
    </div>
  );
};

export default StudentDashboard;