import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { STREAM_DATA, Stream } from '../data/mockData';
import { 
  Trophy, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Target,
  ChevronRight,
  FileText
} from 'lucide-react';

export default function StreamResultPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user?.stream) {
    navigate('/');
    return null;
  }

  const stream = user.stream as Stream;
  const data = STREAM_DATA[stream];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
       <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
             <Trophy className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-900 italic">CareerCompass <span className="text-indigo-600">AI</span></span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto w-full p-8 md:p-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
        >
          {/* Result Header */}
          <div className="bg-indigo-900 p-10 text-center text-white relative">
            <div className="absolute top-4 right-4">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] px-2 py-1 bg-white/10 rounded border border-white/10">Result Found</span>
            </div>
            
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20"
            >
              <Trophy className="w-10 h-10 text-indigo-300" />
            </motion.div>
            
            <h1 className="text-xs font-black uppercase tracking-[0.4em] text-indigo-300 mb-2">Category Mapped</h1>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4 italic">{stream}</h2>
            <div className="flex items-center justify-center gap-4 mt-6">
               <div className="px-4 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4" /> 98.4% Confidence Score
               </div>
            </div>
          </div>

          <div className="p-10">
            <div className="grid md:grid-cols-2 gap-10">
               <div>
                 <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                   <Target className="w-3 h-3" /> Core Interest Indicators
                 </h3>
                 <div className="space-y-3">
                   {["High logical reasoning capacity", "Strong categorical memory", "Preference for abstract systems"].map((point, idx) => (
                      <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="w-5 h-5 bg-indigo-100 rounded flex items-center justify-center shrink-0 text-[10px] font-bold text-indigo-600">
                          {idx + 1}
                        </div>
                        <p className="text-xs font-bold text-slate-800 leading-tight">{point}</p>
                      </div>
                   ))}
                 </div>
               </div>

               <div>
                 <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                   <TrendingUp className="w-3 h-3" /> Growth Projections
                 </h3>
                 <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
                    <p className="text-sm font-medium text-indigo-900 leading-relaxed italic mb-4">
                      "{stream} professionals are currently seeing a 14% higher intake in technical universities compared to the baseline."
                    </p>
                    <div className="flex gap-2">
                       <span className="px-2 py-1 bg-white border border-indigo-200 rounded text-[10px] font-bold uppercase tracking-tight text-indigo-600">High Demand</span>
                       <span className="px-2 py-1 bg-white border border-indigo-200 rounded text-[10px] font-bold uppercase tracking-tight text-indigo-600">Technical Grade A</span>
                    </div>
                 </div>
               </div>
            </div>

            <div className="mt-12 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <FileText className="w-10 h-10 text-slate-300" />
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-slate-800 leading-none mb-1">Integration Step 02</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Subject Selection Module</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                   <button 
                    onClick={() => navigate('/assessment')}
                    className="flex-1 px-6 py-3 border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors"
                   >
                     Reset Loop
                   </button>
                   <button 
                    onClick={() => navigate('/subject-selection')}
                    className="flex-1 btn-primary py-4 px-10 text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 group"
                   >
                     Initialize Phase 2
                     <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="h-10 bg-slate-900 text-slate-500 flex items-center justify-center px-8 text-[10px] font-bold uppercase tracking-widest mt-auto">
        Report Generated By AI-CORE Version 2.4.0
      </footer>
    </div>
  );
}
