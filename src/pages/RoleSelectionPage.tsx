import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, School, ArrowRight, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

export default function RoleSelectionPage() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'school' | 'college') => {
    updateUser({ role });
    navigate(role === 'school' ? '/' : '/college/assessment');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col items-center justify-center p-6">
      <div className="mb-12 flex items-center gap-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <Trophy className="w-5 h-5 text-white" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-indigo-900 italic">CareerCompass <span className="text-indigo-600">AI</span></span>
      </div>

      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8">
        <motion.button
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleRoleSelect('school')}
          className="bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 hover:border-indigo-600 transition-all text-left group shadow-xl shadow-slate-200/50"
        >
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 transition-colors">
            <School className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-3 tracking-tight italic">School Student</h2>
          <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
            Identify your natural stream, choose the right subjects, and validate your academic aptitude.
          </p>
          <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest">
            Enter School Track <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleRoleSelect('college')}
          className="bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 hover:border-indigo-600 transition-all text-left group shadow-xl shadow-slate-200/50"
        >
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 transition-colors">
            <GraduationCap className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-3 tracking-tight italic">College Student</h2>
          <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
            Select specialized career paths, evaluate professional skill gaps, and generate your career roadmap.
          </p>
          <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest">
            Enter College Track <ArrowRight className="w-4 h-4" />
          </div>
        </motion.button>
      </div>

      <p className="mt-12 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Select your current academic status to continue</p>
    </div>
  );
}
