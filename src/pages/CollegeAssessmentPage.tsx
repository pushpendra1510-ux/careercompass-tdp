import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { COLLEGE_ASSESSMENT_QUESTIONS, Stream } from '../data/mockData';
import { Trophy, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function CollegeAssessmentPage() {
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinishing, setIsFinishing] = useState(false);

  const totalQuestions = COLLEGE_ASSESSMENT_QUESTIONS.length;
  const currentQuestion = COLLEGE_ASSESSMENT_QUESTIONS[currentStep];

  const handleSelect = (category: string) => {
    setAnswers(prev => ({ ...prev, [currentStep]: category }));
    if (currentStep < totalQuestions - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    }
  };

  const calculateResult = () => {
    setIsFinishing(true);
    
    const counts: Record<string, number> = {};
    Object.values(answers).forEach(cat => {
      const category = cat as string;
      counts[category] = (counts[category] || 0) + 1;
    });

    const recommendedStream = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as Stream;

    setTimeout(() => {
      updateUser({ stream: recommendedStream });
      navigate('/college/path');
    }, 2000);
  };

  if (isFinishing) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <main className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-xl p-12 text-center max-w-sm w-full"
          >
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-2 tracking-tight italic">Professional Profiling</h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest max-w-xs mx-auto mb-8">
              Synthesizing career trajectory...
            </p>
            <div className="flex items-center gap-2 justify-center text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em]">
               <CheckCircle2 className="w-3 h-3" /> Algorithms Stabilized
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
             <Trophy className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-900 italic">CareerCompass <span className="text-indigo-600">AI</span></span>
        </div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">College Module v1.0</div>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl p-10 md:p-14 overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 p-8">
                 <span className="text-4xl font-black text-slate-50 italic opacity-10">0{currentStep + 1}</span>
              </div>

              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Strategic Assessment</p>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-12 tracking-tight italic leading-tight">
                {currentQuestion.text}
              </h2>

              <div className="grid gap-4">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(option.category)}
                    className={cn(
                      "w-full text-left p-6 rounded-2xl border transition-all duration-300 relative group",
                      answers[currentStep] === option.category
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200"
                        : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-600"
                    )}
                  >
                    <span className="text-sm font-bold tracking-tight">{option.text}</span>
                  </button>
                ))}
              </div>

              <div className="mt-16 flex items-center justify-between">
                <div className="flex gap-2">
                   {COLLEGE_ASSESSMENT_QUESTIONS.map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "h-1 rounded-full transition-all duration-500",
                          i === currentStep ? "w-8 bg-indigo-600" : "w-2 bg-slate-100"
                        )} 
                      />
                   ))}
                </div>

                {currentStep === totalQuestions - 1 ? (
                  <button
                    disabled={!answers[currentStep]}
                    onClick={calculateResult}
                    className={cn(
                      "py-4 px-10 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all",
                      answers[currentStep]
                        ? "bg-indigo-900 text-white shadow-xl hover:bg-black active:scale-95"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    )}
                  >
                    Synthesize Roadmap
                  </button>
                ) : (
                  <button
                    disabled={!answers[currentStep]}
                    onClick={() => setCurrentStep(prev => prev + 1)}
                    className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 hover:opacity-70 transition-opacity disabled:opacity-30"
                  >
                    Next Logic Block <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
