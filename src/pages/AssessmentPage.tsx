import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ASSESSMENT_QUESTIONS, Stream } from '../data/mockData';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Stream>>({});
  const [isFinishing, setIsFinishing] = useState(false);
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const progress = ((currentStep + 1) / totalQuestions) * 100;

  const handleOptionSelect = (qId: number, category: Stream) => {
    setAnswers(prev => ({ ...prev, [qId]: category }));
    
    if (currentStep < totalQuestions - 1) {
      setTimeout(() => setCurrentStep(prev => Math.min(prev + 1, totalQuestions - 1)), 300);
    }
  };

  const calculateResult = () => {
    setIsFinishing(true);
    console.log("ANSWERS:", answers);
    console.log("COUNT:", Object.keys(answers).length);
    console.log("TOTAL:", totalQuestions);
    
    const counts: Record<string, number> = {};
    (Object.values(answers) as Stream[]).forEach(category => {
      counts[category] = (counts[category] || 0) + 1;
    });

    let maxCount = 0;
    let dominantCategory: Stream = 'Science';
    
    (Object.entries(counts) as [Stream, number][]).forEach(([cat, count]) => {
      if (count > maxCount) {
        maxCount = count;
        dominantCategory = cat;
      }
    });

    setTimeout(() => {
      updateUser({ stream: dominantCategory });
      navigate('/stream-result');
    }, 2000);
  };

  const currentQuestion = ASSESSMENT_QUESTIONS[currentStep] || ASSESSMENT_QUESTIONS[0];
  const isLastQuestion = currentStep === totalQuestions - 1;
  const canFinish = Object.keys(answers).length === totalQuestions;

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
            <h2 className="text-2xl font-bold mb-2 tracking-tight">Computational Analysis</h2>
            <p className="text-slate-500 text-xs font-medium max-w-xs mx-auto mb-8">
              Mapping responses to high-density career matrices...
            </p>
            
            <div className="space-y-2 inline-block text-left mx-auto">
                {['Validating Logic', 'Extracting Interests', 'Quantizing Profiles'].map((text, i) => (
                     <motion.div 
                        key={text}
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        transition={{ delay: i * 0.5 }} 
                        className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400"
                     >
                        <div className="w-1 h-1 bg-emerald-500 rounded-full" /> {text}
                     </motion.div>
                ))}
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <div className="bg-white border-b border-slate-200 py-4 px-8 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Interrupt Session
          </button>
          
          <div className="flex flex-col items-center flex-1 mx-8">
            <div className="text-[10px] font-black text-indigo-600 mb-1 uppercase tracking-[0.2em]">
              Processing Block {String(currentStep + 1).padStart(2, '0')} / {totalQuestions}
            </div>
            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden max-w-xs">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-indigo-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
            <Activity className="w-3 h-3 text-emerald-500" />
            ACTIVE ANALYTICS
          </div>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center p-6 mt-16">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            {!isFinishing ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10"
              >
                <div className="mb-4 inline-block px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded uppercase tracking-wider">
                  Behavioral Inquiry
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-10 text-slate-900 tracking-tight leading-tight">
                  {currentQuestion.text}
                </h2>

                <div className="grid gap-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(currentQuestion.id, option.category)}
                      className={cn(
                        "w-full text-left group flex items-center justify-between p-4 rounded-xl border transition-all duration-200",
                        answers[currentQuestion.id] === option.category
                          ? "bg-indigo-50/50 border-indigo-600 shadow-sm"
                          : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                      )}
                    >
                      <span className={cn(
                        "font-bold text-sm tracking-tight",
                        answers[currentQuestion.id] === option.category ? "text-indigo-600" : "text-slate-600"
                      )}>
                        {option.text}
                      </span>
                      {answers[currentQuestion.id] === option.category && (
                        <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-12 flex justify-between items-center sm:hidden">
                    {/* Compact controls for mobile */}
                </div>

                <div className="mt-12 flex justify-between items-center">
                  <button
                    disabled={currentStep === 0}
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className={cn(
                      "text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1",
                      currentStep === 0 && "opacity-0 pointer-events-none"
                    )}
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Previous
                  </button>

                  {isLastQuestion ? (
                    <button
                     type="button"
                      onClick={() => {
                      console.log("CLICKED");

                      if (Object.keys(answers).length !== totalQuestions) {
                        alert("Complete all questions first");
                        return;
                        }

                      calculateResult();
                      }}
                      className="relative z-50 py-3 px-8 rounded-xl bg-indigo-600 text-white"
                        >
                       Generate Career Result
</button>
                    
                  ) : (
                    <button
                      disabled={!answers[currentQuestion.id]}
                      onClick={() => setCurrentStep(prev => prev + 1)}
                      className={cn(
                        "py-3 px-8 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-3",
                        answers[currentQuestion.id]
                          ? "bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50 active:scale-95"
                          : "bg-slate-50 border border-slate-100 text-slate-300 cursor-not-allowed opacity-50"
                      )}
                    >
                      Next Step
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-xl p-12 text-center"
              >
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
                  <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                </div>
                <h2 className="text-2xl font-bold mb-2 tracking-tight">Computational Analysis</h2>
                <p className="text-slate-500 text-xs font-medium max-w-xs mx-auto mb-8">
                  Mapping responses to high-density career matrices...
                </p>
                
                <div className="space-y-2 inline-block text-left mx-auto">
                    {['Validating Logic', 'Extracting Interests', 'Quantizing Profiles'].map((text, i) => (
                         <motion.div 
                            key={text}
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            transition={{ delay: i * 0.5 }} 
                            className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400"
                         >
                            <div className="w-1 h-1 bg-emerald-500 rounded-full" /> {text}
                         </motion.div>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
