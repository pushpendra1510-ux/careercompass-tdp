import React, { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { STREAM_DATA, Stream } from '../data/mockData';
import {
  Trophy,
  CheckCircle2,
  LogOut,
  Target
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Redirect if no stream
  useEffect(() => {
    if (!user?.stream) {
      navigate('/');
    }
  }, [user, navigate]);

  // Stable session ID
  const sessionId = useRef(
    Math.random().toString(36).substring(7).toUpperCase()
  );

  if (!user?.stream) return null;

  const stream = user.stream as Stream;
  const data = STREAM_DATA[stream];

  if (!data) {
    navigate('/');
    return null;
  }

  const score = user.testScore ?? 0;
  const streamMatch = Math.min(100, Math.round(score * 1.2));
  const otherStreams = Math.max(0, Math.round(score * 0.5));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 border border-slate-200">

      {/* NAVBAR */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold italic text-indigo-900">
            CareerCompass <span className="text-indigo-600">AI</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <span className="text-sm font-bold text-indigo-600 border-b-2 border-indigo-600 pb-1">
              Dashboard
            </span>

            <Link to="/assessment" className="text-sm text-slate-500 hover:text-indigo-600">
              Assessment
            </Link>

            <Link to="/knowledge-test" className="text-sm text-slate-500 hover:text-indigo-600">
              Knowledge Test
            </Link>
          </div>

          <div className="h-8 w-[1px] bg-slate-200"></div>

          <div className="flex items-center gap-3 bg-slate-100 py-1.5 px-3 rounded-full">
            <div className="text-right">
              <p className="text-xs font-bold">{user.name}</p>
              <p className="text-[10px] text-slate-500">Student Candidate</p>
            </div>

            <div className="w-8 h-8 rounded-full bg-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-xs">
              {user.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
          </div>

          <button onClick={logout} aria-label="Log out">
            <LogOut className="w-5 h-5 text-slate-400 hover:text-red-500" />
          </button>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-grow flex p-6 gap-6 overflow-auto">

        {/* SIDEBAR */}
        <aside className="w-72 flex flex-col gap-6">

          {/* SCORE */}
          <div className="bg-white p-5 rounded-2xl border">
            <p className="text-xs text-slate-400 mb-4">Aptitude Profile</p>

            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">{score}%</span>
              <span className="text-sm text-indigo-600">Target</span>
            </div>

            <div className="mt-4 space-y-3">

              {/* Stream Match */}
              <div>
                <div className="flex justify-between text-xs">
                  <span>{stream} Match</span>
                  <span>{streamMatch}%</span>
                </div>
                <div className="bg-slate-100 h-1.5 rounded">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${streamMatch}%` }}
                    className="bg-indigo-500 h-full"
                  />
                </div>
              </div>

              {/* Other Streams */}
              <div>
                <div className="flex justify-between text-xs">
                  <span>Other Streams</span>
                  <span>{otherStreams}%</span>
                </div>
                <div className="bg-slate-100 h-1.5 rounded">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${otherStreams}%` }}
                    className="bg-slate-300 h-full"
                  />
                </div>
              </div>

            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <div className="flex-grow flex flex-col gap-6">

          {/* SUBJECT MAPPING */}
          <div className="bg-white rounded-2xl border">
            <div className="px-6 py-4 border-b flex justify-between">
              <h2 className="font-bold">Subject Mapping Profile</h2>
              <span className="text-xs text-indigo-600">98.4% Reliable</span>
            </div>

            <div className="flex">
              {(['Science', 'Commerce', 'Arts'] as Stream[]).map((s) => {
                const isSelected = s === stream;

                return (
                  <div
                    key={s}
                    className={cn(
                      'flex-1 p-5',
                      isSelected ? 'bg-indigo-50' : 'opacity-40'
                    )}
                  >
                    <h3>{s}</h3>

                    <ul>
                      {STREAM_DATA[s]?.subjects.map((subject) => {
                        const isUser = user.subjects?.includes(subject);

                        return (
                          <li
                            key={subject}
                            className={cn(
                              'p-2 border rounded',
                              isUser ? 'bg-white text-indigo-600' : ''
                            )}
                          >
                            {subject}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="h-10 bg-slate-900 text-slate-500 flex items-center justify-between px-8 text-xs">
        <div className="flex gap-6">
          <span>Analytics Active</span>
          <span>SID: {sessionId.current}</span>
        </div>

        <div className="flex gap-6">
          <button>Privacy</button>
          <span className="text-indigo-400">v2.4.0</span>
        </div>
      </footer>
    </div>
  );
}