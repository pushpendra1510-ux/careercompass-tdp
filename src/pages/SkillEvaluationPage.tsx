import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { SKILL_MATRICES, Stream } from '../data/mockData';
import { Trophy, Check, ArrowRight, Zap, Target, Star } from 'lucide-react';
import { cn } from '../lib/utils';

export default function SkillEvaluationPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const stream = (user?.stream as Stream) || 'Technology';
  const skillMatrix = SKILL_MATRICES[stream];
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleComplete = () => {
    updateUser({ skills: selectedSkills });
    navigate('/college/roadmap');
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

      <main className="max-w-4xl mx-auto w-full p-8 md:p-16">
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl p-10 md:p-16 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
             <Zap className="w-64 h-64 text-indigo-900" />
          </div>

          <div className="relative z-10">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full mb-6">
                <Target className="w-3 h-3 text-indigo-600" />
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{stream} Core Domain</span>
             </div>
             
             <h1 className="text-4xl font-black text-slate-900 tracking-tight italic mb-4">Competency <span className="text-indigo-600">Inventory</span></h1>
             <p className="text-slate-500 mb-12 max-w-xl font-medium leading-relaxed">
               {skillMatrix.description} Mark the skills you currently possess to identify developmental gaps for your {user?.collegePath} track.
             </p>

             <div className="grid sm:grid-cols-2 gap-4">
               {skillMatrix.skills.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={cn(
                        "flex items-center justify-between p-6 rounded-2xl border transition-all text-left group",
                        isSelected 
                          ? "bg-indigo-50 border-indigo-600 shadow-lg shadow-indigo-100" 
                          : "bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50"
                      )}
                    >
                      <div className="flex items-center gap-4">
                         <div className={cn(
                           "w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all",
                           isSelected ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200"
                         )}>
                           {isSelected && <Check className="w-4 h-4" />}
                         </div>
                         <span className={cn(
                           "text-sm font-bold tracking-tight",
                           isSelected ? "text-indigo-900" : "text-slate-600 group-hover:text-slate-900"
                         )}>{skill}</span>
                      </div>
                      <Star className={cn("w-4 h-4 transition-colors", isSelected ? "text-indigo-300 fill-indigo-300" : "text-slate-100")} />
                    </button>
                  );
               })}
             </div>

             <div className="mt-16 pt-12 border-t border-slate-100 flex items-center justify-between">
                <div className="text-left">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gap Analysis</p>
                   <p className="text-sm font-black text-indigo-900 leading-none">
                     {skillMatrix.skills.length - selectedSkills.length} SKILLS TO ACQUIRE
                   </p>
                </div>
                
                <button
                  onClick={handleComplete}
                  className="bg-indigo-900 text-white py-4 px-12 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-black transition-all active:scale-95 flex items-center gap-4"
                >
                  Generate Roadmap <ArrowRight className="w-4 h-4" />
                </button>
             </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
