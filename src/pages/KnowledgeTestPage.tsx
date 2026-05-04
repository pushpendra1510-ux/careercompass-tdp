import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { STREAM_DATA, Stream } from '../data/mockData';
import { Trophy, Timer, AlertCircle, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export default function KnowledgeTestPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const stream = (user?.stream as Stream) || 'Science';
  const testData = STREAM_DATA[stream].test;
  
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isFinishing, setIsFinishing] = useState(false);
  const [testResult, setTestResult] = useState<{ score: number; correct: number } | null>(null);

  const totalQuestions = testData.length;
  const currentQuestion = testData[currentStep];

  if (!currentQuestion && !isFinishing && !testResult) return null;

  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSelect = (option: string) => {
    setAnswers(prev => ({ ...prev, [currentStep]: option }));
    if (currentStep < totalQuestions - 1) {
      setTimeout(() => setCurrentStep(prev => Math.min(prev + 1, totalQuestions - 1)), 300);
    }
  };

  const handleFinish = () => {
    setIsFinishing(true);
    let correctCount = 0;
    testData.forEach((td, idx) => {
      if (answers[idx] === td.correct) correctCount++;
    });
    const score = Math.round((correctCount / totalQuestions) * 100);
    
    updateUser({ testScore: score });

    setTimeout(() => {
      setTestResult({ score, correct: correctCount });
      setIsFinishing(false);
    }, 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
        <div className="flex items-center gap-6">
           <div className={cn(
             "px-4 py-2 rounded-lg flex items-center gap-3 border shadow-inner transition-colors",
             timeLeft < 60 ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse" : "bg-slate-100 border-slate-200 text-slate-600"
           )}>
             <Timer className="w-4 h-4" />
             <span className="text-sm font-black tabular-nums">{formatTime(timeLeft)}</span>
           </div>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
           <AnimatePresence mode="wait">
             {!isFinishing && !testResult ? (
               <motion.div
                 key={currentStep}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
               >
                 <div className="px-8 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>Block {currentStep + 1} of {totalQuestions}</span>
                    <span className="flex items-center gap-2"><ShieldCheck className="w-3 h-3" /> Secure Proctoring</span>
                 </div>

                 <div className="p-8 md:p-10">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-10 tracking-tight leading-tight">
                       {currentQuestion.q}
                    </h2>

                    <div className="grid gap-3">
                       {currentQuestion.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSelect(option)}
                            className={cn(
                              "w-full text-left p-4 rounded-xl border transition-all text-sm font-bold tracking-tight",
                              answers[currentStep] === option
                                ? "bg-indigo-50 border-indigo-600 text-indigo-900 shadow-sm"
                                : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-600"
                            )}
                          >
                             <span className="mr-4 text-slate-300 font-black italic">{String.fromCharCode(65 + idx)}</span>
                             {option}
                          </button>
                       ))}
                    </div>

                    <div className="mt-12 flex justify-between items-center">
                       <div className="flex-1 max-w-[200px] bg-slate-100 h-1 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
                            className="h-full bg-indigo-600"
                          />
                       </div>
                       
                       {currentStep === totalQuestions - 1 ? (
                          <button
                             onClick={handleFinish}
                             disabled={!answers[currentStep]}
                             className={cn(
                               "py-3 px-8 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300",
                               answers[currentStep]
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5"
                                : "bg-slate-100 text-slate-400 cursor-not-allowed"
                             )}
                          >
                            Submit Evaluation
                          </button>
                       ) : (
                          <button
                            onClick={() => setCurrentStep(prev => prev + 1)}
                            disabled={!answers[currentStep]}
                            className={cn(
                               "text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:opacity-80 transition-opacity flex items-center gap-2",
                               !answers[currentStep] && "opacity-50 pointer-events-none"
                            )}
                          >
                            Next Module <ChevronRight className="w-4 h-4" />
                          </button>
                       )}
                    </div>
                 </div>
               </motion.div>
             ) : isFinishing ? (
               <motion.div
                 key="finishing"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 1.05 }}
                 className="bg-indigo-900 rounded-2xl p-12 text-center text-white shadow-2xl relative overflow-hidden"
               >
                 <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
                 <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-white/10">
                   <div className="w-8 h-8 border-4 border-indigo-400 border-t-white rounded-full animate-spin" />
                 </div>
                 <h2 className="text-2xl font-bold mb-2 tracking-tight">Syncing Evaluation</h2>
                 <p className="text-indigo-300 text-xs font-medium max-w-xs mx-auto mb-8">
                   Uploading aptitude markers to permanent user record...
                 </p>
                 <div className="bg-indigo-950/50 rounded-xl p-4 border border-white/5 inline-block text-left">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none mb-2">Network Status</p>
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                       <CheckCircle2 className="w-3 h-3" /> UPLINK SECURE
                    </div>
                 </div>
               </motion.div>
             ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-12 text-center"
                >
                   <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-emerald-100">
                      <Trophy className="w-10 h-10 text-emerald-500" />
                   </div>
                   <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-2 italic">Assignment Complete</h2>
                   <p className="text-slate-500 text-sm font-medium mb-10">Your aptitude metrics have been successfully calculated.</p>
                   
                   <div className="grid grid-cols-2 gap-4 mb-10">
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Aptitude Score</p>
                         <p className="text-4xl font-black text-indigo-600">{testResult?.score}%</p>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Correct Answers</p>
                         <p className="text-4xl font-black text-slate-900">{testResult?.correct}/{totalQuestions}</p>
                      </div>
                   </div>

                   <button
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.3em]"
                   >
                      Access Career Dashboard
                   </button>
                </motion.div>
             )}
           </AnimatePresence>
        </div>
      </main>

      <div className="p-6 fixed bottom-0 left-0 right-0 pointer-events-none opacity-50 flex items-center gap-2 px-8">
          <AlertCircle className="w-4 h-4 text-slate-300" />
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Anti-Cheat Engine Active</span>
      </div>
    </div>
  );
}
