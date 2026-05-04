import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { STREAM_DATA, Stream } from '../data/mockData';
import { Trophy, Check, ArrowLeft, ArrowRight, Book } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SubjectSelectionPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const stream = (user?.stream as Stream) || 'Science';
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(user?.subjects || []);

  const subjects = STREAM_DATA[stream].subjects;

  const toggleSubject = (subject: string) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) 
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const handleComplete = () => {
    updateUser({ subjects: selectedSubjects });
    navigate('/knowledge-test');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
       <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
             <Trophy className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-900 italic">CareerCompass <span className="text-indigo-600">AI</span></span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto w-full p-8 md:p-12">
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden"
        >
          <div className="p-10 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div>
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 mb-2">Academic Matrix Selection</p>
               <h1 className="text-3xl font-black text-slate-800 tracking-tight italic">Construct Your Discipline <span className="text-indigo-600">Stack</span></h1>
             </div>
             <div className="flex items-center gap-4">
                <div className="px-5 py-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 text-center">
                   <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Recommended</p>
                   <p className="text-sm font-black italic">{stream}</p>
                </div>
             </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid lg:grid-cols-3 gap-10">
               {['Science', 'Commerce', 'Arts'].map((s) => (
                 <div key={s} className={cn(
                   "flex flex-col rounded-3xl p-6 border-2 transition-all",
                   stream === s ? "border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50" : "border-slate-100 bg-white opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                 )}>
                    <div className="flex items-center gap-3 mb-8">
                       <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm">
                          <Book className="w-5 h-5 text-indigo-600" />
                       </div>
                       <h3 className="text-lg font-black tracking-tighter italic text-slate-800">{s}</h3>
                    </div>

                    <div className="space-y-3 flex-1">
                       {STREAM_DATA[s as Stream].subjects.map((sub) => {
                          const isSelected = selectedSubjects.includes(sub);
                          const isRecommendedStream = s === stream;
                          return (
                            <button
                              key={sub}
                              disabled={!isRecommendedStream}
                              onClick={() => toggleSubject(sub)}
                              className={cn(
                                "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                                isSelected 
                                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200" 
                                  : "bg-white border-slate-100 hover:border-slate-200"
                              )}
                            >
                               <span className="text-xs font-bold tracking-tight">{sub}</span>
                               <div className={cn(
                                 "w-4 h-4 rounded flex items-center justify-center border transition-all",
                                 isSelected ? "bg-white border-white text-indigo-600" : "bg-slate-50 border-slate-200"
                               )}>
                                 {isSelected && <Check className="w-3 h-3" />}
                               </div>
                            </button>
                          );
                       })}
                    </div>
                 </div>
               ))}
            </div>

            <div className="mt-16 pt-10 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => navigate('/stream-result')}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> RECALIBRATE STREAM
                </button>
                
                <button
                  disabled={selectedSubjects.length < 3}
                  onClick={handleComplete}
                  className={cn(
                    "py-4 px-12 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all",
                    selectedSubjects.length >= 3
                      ? "bg-indigo-900 text-white shadow-2xl hover:bg-black active:scale-95"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  )}
                >
                  Lock Subjects & Initialize Test
                </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
