import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Stream } from '../data/mockData';
import { Trophy, Calendar, Map, CheckCircle2, ArrowRight, Flag, Compass, Circle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function CareerRoadmapPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stream = (user?.stream as Stream) || 'Technology';

  const roadmapSteps = [
    { title: "Academic Foundation", desc: `Finalize subjects in ${stream}`, period: "Current Year" },
    { title: "Skill Acquisition", desc: `Master missing competencies`, period: "Year 1" },
    { title: "Industry Exposure", desc: "Internships and real-world projects", period: "Year 2" },
    { title: "Strategic Launch", desc: `Execute ${user?.collegePath} transition`, period: "Year 3" },
  ];

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col text-white selection:bg-indigo-500">
      <nav className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
             <Trophy className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white italic">CareerCompass <span className="text-indigo-400">AI</span></span>
        </div>
        <button 
          onClick={() => navigate('/college/dashboard')}
          className="text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-slate-900 transition-all active:scale-95"
        >
          Finalize & Save
        </button>
      </nav>

      <main className="max-w-6xl mx-auto w-full p-10 md:p-20 flex-1 flex flex-col items-center">
        <div className="text-center mb-24 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-indigo-500/20"
          >
             <Compass className="w-8 h-8 text-indigo-400 animate-pulse" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter italic mb-6">Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-600">Roadmap</span></h1>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">
            Your high-definition trajectory mapping is complete. This roadmap is optimized for your {stream} domain and {user?.collegePath} trajectory.
          </p>
        </div>

        <div className="relative w-full max-w-4xl">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/80 via-white/10 to-transparent md:-translate-x-1/2" />
          
          <div className="space-y-12">
            {roadmapSteps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-12 md:gap-32 w-full",
                  i % 2 !== 0 && "md:flex-row-reverse"
                )}
              >
                <div className="hidden md:block flex-1" />
                
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                   <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                   </div>
                </div>

                <div className={cn(
                  "flex-1 w-full pl-20 md:pl-0",
                  i % 2 === 0 ? "md:text-right" : "md:text-left"
                )}>
                   <div className="inline-block px-4 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> {step.period}
                      </div>
                   </div>
                   <h3 className="text-2xl font-black italic tracking-tight mb-2">{step.title}</h3>
                   <p className="text-slate-500 text-sm font-medium">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-32 w-full max-w-2xl bg-white/5 rounded-[3rem] p-12 border border-white/10 text-center relative overflow-hidden group">
           <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
           <Flag className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
           <h2 className="text-3xl font-black italic tracking-tighter mb-4">Ultimate Destination Reached</h2>
           <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed">
             Full synchronization with industry standards established. Access your persistent dashboard for continuous monitoring.
           </p>
           <button
            onClick={() => navigate('/college/dashboard')}
            className="btn-primary py-5 px-16 text-[10px] font-black uppercase tracking-[0.4em] relative overflow-hidden"
           >
             Final Deployment
           </button>
        </div>
      </main>

      <footer className="h-32 border-t border-white/5 flex items-center justify-center text-[10px] font-black text-slate-700 uppercase tracking-widest">
         CareerCompass AI // Strategic Guidance System v1.0
      </footer>
    </div>
  );
}
