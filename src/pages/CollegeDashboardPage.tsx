import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Stream } from '../data/mockData';
import { Trophy, LogOut, Briefcase, Rocket, ShieldCheck, GraduationCap, Zap, Activity, Target } from 'lucide-react';
import { cn } from '../lib/utils';

export default function CollegeDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const stream = (user?.stream as Stream) || 'Technology';

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const getPathIcon = () => {
    switch (user?.collegePath) {
      case 'job': return <Briefcase className="w-6 h-6 text-indigo-600" />;
      case 'startup': return <Rocket className="w-6 h-6 text-indigo-600" />;
      case 'govt': return <ShieldCheck className="w-6 h-6 text-indigo-600" />;
      case 'studies': return <GraduationCap className="w-6 h-6 text-indigo-600" />;
      default: return <Briefcase className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <nav className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
             <Trophy className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-indigo-900 italic">CareerCompass <span className="text-indigo-600">AI</span></span>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-rose-500 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Terminate Session
        </button>
      </nav>

      <main className="max-w-7xl mx-auto w-full p-8 md:p-12">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
           <div>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-2">Authenticated Profile</p>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic">Welcome, <span className="text-indigo-600 underline decoration-indigo-200 italic">{user?.name}</span></h1>
           </div>
           <div className="flex items-center gap-4">
              <div className="px-6 py-4 bg-white border border-slate-200 rounded-[1.5rem] shadow-sm">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Core Domain</p>
                 <p className="text-xl font-black text-slate-900 leading-none">{stream}</p>
              </div>
              <div className="px-6 py-4 bg-indigo-600 text-white rounded-[1.5rem] shadow-xl shadow-indigo-100">
                 <p className="text-[10px] font-black text-white/60 uppercase tracking-widest leading-none mb-2">Strategic Path</p>
                 <p className="text-xl font-black leading-none flex items-center gap-2">
                   {user?.collegePath?.toUpperCase()}
                 </p>
              </div>
           </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
           <div className="md:col-span-8 space-y-8">
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
                 <div className="p-10 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-lg font-black italic tracking-tight text-slate-800">Skill Competency Matrix</h3>
                    <Zap className="w-5 h-5 text-indigo-600" />
                 </div>
                 <div className="p-10">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                       {user?.skills?.map((skill, i) => (
                          <motion.div 
                            key={skill}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 bg-slate-50 border border-slate-100 rounded-2xl text-center group"
                          >
                             <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                <Activity className="w-5 h-5" />
                             </div>
                             <p className="text-xs font-black tracking-tight text-slate-800 leading-tight uppercase">{skill}</p>
                          </motion.div>
                       ))}
                       {(user?.skills?.length || 0) === 0 && (
                          <div className="col-span-4 py-12 text-center text-slate-400 font-medium italic">
                             Technical profile incomplete. Re-evaluate skills.
                          </div>
                       )}
                    </div>
                 </div>
              </div>

              <div className="bg-indigo-900 rounded-[2.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                 <h3 className="text-2xl font-black italic tracking-tight mb-8">Next Actionable Threshold</h3>
                 <div className="flex items-center gap-12">
                    <div className="flex-1">
                       <p className="text-indigo-300 text-sm font-medium mb-6 leading-relaxed">
                          Your next architectural milestone involves mastering "Cloud Infrastructure" as part of your {stream} specialization. Complete this within 90 days.
                       </p>
                       <button className="bg-white text-indigo-900 py-3 px-8 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 transition-colors">
                          Activate Milestone
                       </button>
                    </div>
                    <div className="w-32 h-32 bg-white/10 rounded-3xl border border-white/10 flex flex-col items-center justify-center text-center">
                       <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2">Progress</p>
                       <p className="text-4xl font-black">68%</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="md:col-span-4 space-y-8">
              <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-xl">
                 <h3 className="text-lg font-black italic tracking-tight mb-8 text-slate-800">Domain Metrics</h3>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between items-end mb-2">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Aptitude Score</p>
                          <p className="text-sm font-black text-emerald-600">PREMIUM</p>
                       </div>
                       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[92%]" />
                       </div>
                    </div>
                    <div>
                       <div className="flex justify-between items-end mb-2">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Readiness</p>
                          <p className="text-sm font-black text-indigo-600">84%</p>
                       </div>
                       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-600 w-[84%]" />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-xl overflow-hidden group">
                 <h3 className="text-lg font-black italic tracking-tight mb-4 text-slate-800">Career Roadmap</h3>
                 <p className="text-xs text-slate-400 font-medium mb-8 leading-relaxed">View your detailed step-by-step professional trajectory.</p>
                 <button 
                  onClick={() => navigate('/college/roadmap')}
                  className="w-full py-4 border-2 border-indigo-600 text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center gap-3"
                 >
                    Launch Blueprint <Map className="w-4 h-4" />
                 </button>
              </div>

              <div className="p-8 bg-indigo-50 border border-indigo-100 rounded-[2.5rem] flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <Target className="w-6 h-6 text-indigo-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-indigo-900 uppercase tracking-widest">Active Focus</p>
                    <p className="text-sm font-black text-indigo-600 italic">Core Competency Module</p>
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
