/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Loader2 } from 'lucide-react';
// Lazy load pages for better performance
const AuthPage = lazy(() => import('./pages/AuthPage'));
const RoleSelectionPage = lazy(() => import('./pages/RoleSelectionPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'));
const StreamResultPage = lazy(() => import('./pages/StreamResultPage'));
const SubjectSelectionPage = lazy(() => import('./pages/SubjectSelectionPage'));
const KnowledgeTestPage = lazy(() => import('./pages/KnowledgeTestPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

// College Flow
const CollegeAssessmentPage = lazy(() => import('./pages/CollegeAssessmentPage'));
const CareerPathSelectionPage = lazy(() => import('./pages/CareerPathSelectionPage'));
const SkillEvaluationPage = lazy(() => import('./pages/SkillEvaluationPage'));
const CareerRoadmapPage = lazy(() => import('./pages/CareerRoadmapPage'));
const CollegeDashboardPage = lazy(() => import('./pages/CollegeDashboardPage'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
  </div>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            
            <Route path="/role-selection" element={
              <ProtectedRoute>
                <RoleSelectionPage />
              </ProtectedRoute>
            } />

            <Route path="/" element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            } />
            
            <Route path="/assessment" element={
              <ProtectedRoute>
                <AssessmentPage />
              </ProtectedRoute>
            } />
            
          <Route path="/stream-result" element={
            <ProtectedRoute>
              <StreamResultPage />
            </ProtectedRoute>
          } />
          
          <Route path="/subject-selectionPage" element={
            <ProtectedRoute>
              <SubjectSelectionPage />
            </ProtectedRoute>
          } />
          
          <Route path="/knowledge-test" element={
              <ProtectedRoute>
                <KnowledgeTestPage />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />

            {/* College Routes */}
            <Route path="/college/assessment" element={
              <ProtectedRoute>
                <CollegeAssessmentPage />
              </ProtectedRoute>
            } />
            <Route path="/college/path" element={
              <ProtectedRoute>
                <CareerPathSelectionPage />
              </ProtectedRoute>
            } />
            <Route path="/college/skill-eval" element={
              <ProtectedRoute>
                <SkillEvaluationPage />
              </ProtectedRoute>
            } />
            <Route path="/college/roadmap" element={
              <ProtectedRoute>
                <CareerRoadmapPage />
              </ProtectedRoute>
            } />
            <Route path="/college/dashboard" element={
              <ProtectedRoute>
                <CollegeDashboardPage />
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

