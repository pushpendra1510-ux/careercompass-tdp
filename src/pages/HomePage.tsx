import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trophy, Sparkles, Target, Zap, ArrowRight, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

import Navbar from '../components/Navbar';

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: Sparkles,
      title: "Data-Driven Matching",
      desc: "Our algorithms map your psychological profile to 500+ career paths.",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      icon: Target,
      title: "Stream Isolation",
      desc: "Purely separated categories to ensure zero overlap and crystal clarity.",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      icon: Zap,
      title: "Technical Validation",
      desc: "Integrated aptitude testing to verify competency levels in real-time.",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-x-hidden">
      <Navbar />

      <main className="flex-grow flex flex-col p-8 md:p-12 items-center justify-center relative">
        {/* Background Accents */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl" />

        <div className="max-w-4xl w-full text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-md text-[10px] font-black uppercase tracking-[0.2em] mb-8"
          >
            <Sparkles className="w-3 h-3" /> System v2.4.0 Live
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 mb-8 leading-none"
          >
            Engineering <span className="text-indigo-600 italic">Ideal</span> Futures
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            A high-density career mapping engine designed for students seeking categorical clarity post-grade 10 & 12. Assessment based on interest isolation.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => navigate(user?.role === 'college' ? '/college/assessment' : '/assessment')}
              className="btn-primary py-4 px-10 text-base uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 group"
            >
              Initialize {user?.role === 'college' ? 'Path Mapping' : 'Stream Assessment'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary py-4 px-10 text-base uppercase tracking-widest">
              Core Documentation
            </button>
          </motion.div>
        </div>

        <div className="max-w-6xl w-full mt-24 grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-600 transition-all group"
            >
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110", feature.bg)}>
                <feature.icon className={cn("w-5 h-5", feature.color)} />
              </div>
              <h3 className="text-sm font-black uppercase tracking-tight mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors">{feature.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="h-10 bg-slate-900 text-slate-500 flex items-center justify-between px-8 text-[10px] font-bold uppercase tracking-wider mt-auto">
        <span>Cloud Node: APAC-01</span>
        <span className="text-indigo-500 italic">Ready for Initialization</span>
      </footer>
    </div>
  );
}
