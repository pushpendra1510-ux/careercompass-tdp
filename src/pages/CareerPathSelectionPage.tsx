import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { COLLEGE_PATHS } from '../data/mockData';
import { Trophy, Briefcase, GraduationCap, Rocket, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

const iconMap = {
  Briefcase: Briefcase,
  GraduationCap: GraduationCap,
  Rocket: Rocket,
  ShieldCheck: ShieldCheck,
};

export default function CareerPathSelectionPage() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedPath) {
      updateUser({ collegePath: selectedPath });
      navigate('/college/skill-eval');
    }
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

      <main className="max-w-5xl mx-auto w-full p-8 md:p-16">
        <div className="mb-16">
          <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Strategic Trajectory</p>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight italic">Define Your Next <span className="text-indigo-600 underline decoration-indigo-200">Evolution</span></h1>
          <p className="text-slate-500 mt-6 max-w-2xl font-medium leading-relaxed">
            Select the primary engagement model you wish to pursue post-graduation. This choice will optimize your personalized roadmap.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLEGE_PATHS.map((path) => {
            const Icon = iconMap[path.icon as keyof typeof iconMap];
            const isSelected = selectedPath === path.id;

            return (
              <motion.button
                key={path.id}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPath(path.id)}
                className={cn(
                  "p-8 rounded-[2rem] border-2 transition-all text-left flex flex-col h-full",
                  isSelected 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-2xl shadow-indigo-200" 
                    : "bg-white border-slate-100 hover:border-slate-200"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                  isSelected ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-600"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black tracking-tight mb-3 italic">{path.title}</h3>
                <p className={cn(
                  "text-xs font-medium leading-relaxed mb-8 flex-1",
                  isSelected ? "text-indigo-100" : "text-slate-400"
                )}>
                  {path.description}
                </p>
                <div className={cn(
                  "w-6 h-6 rounded-full border flex items-center justify-center",
                  isSelected ? "bg-white border-white text-indigo-600" : "border-slate-200"
                )}>
                   {isSelected && <ArrowRight className="w-3 h-3" />}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-20 pt-12 border-t border-slate-200 flex items-center justify-between">
            <button 
              onClick={() => navigate('/college/assessment')}
              className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Go Back
            </button>

            <button
              disabled={!selectedPath}
              onClick={handleContinue}
              className={cn(
                "py-4 px-12 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all",
                selectedPath
                  ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100 hover:bg-black active:scale-95"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              )}
            >
              Initialize Skill Evaluation
            </button>
        </div>
      </main>
    </div>
  );
}
