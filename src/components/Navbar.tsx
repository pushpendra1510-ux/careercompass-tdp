import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, LogOut, Sun, Moon, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isDark, toggleTheme } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Trophy className="w-4 h-4 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-indigo-900 dark:text-white italic">CareerCompass <span className="text-indigo-600">AI</span></span>
      </div>
      
      <div className="flex items-center gap-4 md:gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-800"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {user && (
          <div className="hidden md:flex items-center gap-3 bg-slate-50 dark:bg-slate-800 py-1.5 px-3 rounded-full border border-slate-100 dark:border-slate-800">
             <div className="text-right">
               <p className="text-[10px] font-black leading-none uppercase tracking-tighter dark:text-slate-200">{user.name}</p>
               <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{user.role} Track</p>
             </div>
             <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-[10px] font-black text-indigo-600 dark:text-indigo-400">
                {user.name.charAt(0)}
             </div>
          </div>
        )}
        
        <button 
          onClick={handleLogout}
          className="text-[10px] font-black text-slate-400 hover:text-rose-500 uppercase tracking-widest transition-colors"
        >
          {user ? 'Exit' : 'Login'}
        </button>
      </div>
    </nav>
  );
}
