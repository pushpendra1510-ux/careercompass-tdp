import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";

import { auth } from "../firebase/config";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // 🔐 LOGIN
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        // 📝 SIGNUP
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        // 🔥 SAVE NAME
        await updateProfile(userCredential.user, {
          displayName: name || "User"
        });
      }

      navigate("/role-selection");

    } catch (error: any) {
      console.error(error);

      if (error.code === "auth/user-not-found") {
        alert("User not found, please signup first");
      } else if (error.code === "auth/wrong-password") {
        alert("Wrong password");
      } else if (error.code === "auth/weak-password") {
        alert("Password must be at least 6 characters");
      } else {
        alert(error.message);
      }

    } finally {
      // ✅ ALWAYS RUNS (even if error happens)
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full relative z-10"
      >
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">

          {/* HEADER */}
          <div className="bg-indigo-900 p-8 text-center">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">
              CareerCompass AI
            </h1>
          </div>

          {/* FORM */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">

              {!isLogin && (
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 border rounded"
                />
              )}

              <input
                required
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border rounded"
              />

              <input
                required
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border rounded"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white p-3 rounded"
              >
                {loading ? "Loading..." : isLogin ? "Login" : "Signup"}
              </button>
            </form>

            {/* TOGGLE */}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="mt-4 text-sm text-indigo-600"
            >
              {isLogin
                ? "Create Account"
                : "Already have an account?"}
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}