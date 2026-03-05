import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { XPProvider } from './context/XPContext';
import { NotificationProvider } from './context/NotificationContext';
import XPToast from './components/XPToast';
import AdminLayout from './components/layout/AdminLayout.tsx';
import TeacherLayout from './components/layout/TeacherLayout.tsx';
import StudentLayout from './components/layout/StudentLayout.tsx';

import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import NotFound from './pages/NotFound';

import StudentDashboard from './pages/student/StudentDashboard';
import PracticeKit from './pages/student/PracticeKit';
import LearningMode from './pages/student/LearningMode';
import Progress from './pages/student/Progress';
import Assignments from './pages/student/Assignments';
import QuizSession from './pages/student/QuizSession';
import TakeQuiz from './pages/student/TakeQuiz';
import QuizHistory from './pages/student/QuizHistory';
import ClassSpace from './pages/student/ClassSpace';
import PerformanceArchives from './pages/student/PerformanceArchives';
import SHSPredictor from './pages/student/SHSPredictor';
import RemediationHub from './pages/student/RemediationHub';
import RegionalSettings from './pages/student/RegionalSettings';
import RegionalLeaderboard from './pages/student/RegionalLeaderboard';
import PerformanceAnalytics from './pages/student/PerformanceAnalytics';
import FocusHub from './pages/student/FocusHub';
import ScenarioOptimizer from './pages/student/ScenarioOptimizer.tsx';
import StudentProfile from './pages/student/Profile';

import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherClassSpace from './pages/teacher/TeacherClassSpace';
import QuizStudio from './pages/teacher/QuizStudio';
import QuizBuilder from './pages/teacher/QuizBuilder';
import AIQuizGenerator from './pages/teacher/AIQuizGenerator';
import AssignmentPanel from './pages/teacher/AssignmentPanel';
import TeacherAnalytics from './pages/teacher/TeacherAnalytics';
import CurriculumManager from './pages/teacher/CurriculumManager';
import TeacherProfile from './pages/teacher/TeacherProfile';

import AdminDashboard from './pages/admin/AdminDashboard';
import TeacherManagement from './pages/admin/TeacherManagement';
import SchoolSettings from './pages/admin/SchoolSettings';
import Reports from './pages/admin/Reports';
import AdminProfile from './pages/admin/AdminProfile';

import SharedProfile from './pages/shared/Profile';

import PracticeSession from './pages/student/PracticeSession';

function App() {
  return (
    <NotificationProvider>
      <XPProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="teachers" element={<TeacherManagement />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<SchoolSettings />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route index element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="class/:id" element={<TeacherClassSpace />} />
              <Route path="analytics" element={<TeacherAnalytics />} />
              <Route path="curriculum" element={<CurriculumManager />} />
              <Route path="quiz-studio" element={<QuizStudio />} />
              <Route path="quiz/create" element={<QuizStudio initialMode="manual" />} />
              <Route path="quiz/ai" element={<QuizStudio initialMode="ai" />} />
              <Route path="quiz/builder" element={<QuizBuilder />} />
              <Route path="quiz/generator" element={<AIQuizGenerator />} />
              <Route path="quiz/:id/assign" element={<AssignmentPanel />} />
              <Route path="class/:id/analytics" element={<TeacherClassSpace />} />
              <Route path="profile" element={<TeacherProfile />} />
            </Route>

            {/* Student Routes */}
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<StudentDashboard />} />
              <Route path="dashboard" element={<StudentDashboard />} />

              <Route path="practice" element={<PracticeKit />} />
              <Route path="practice/:id" element={<PracticeSession />} />
              <Route path="learn" element={<LearningMode />} />
              <Route path="progress" element={<Progress />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="assignments" element={<Assignments />} />
              <Route path="class/:id" element={<ClassSpace />} />
              <Route path="archives" element={<PerformanceArchives />} />
              <Route path="quiz/:id" element={<QuizSession />} />
              <Route path="quiz/take" element={<TakeQuiz />} />
              <Route path="quiz-history" element={<QuizHistory />} />
              <Route path="predictor" element={<SHSPredictor />} />
              <Route path="focus" element={<FocusHub />} />
              <Route path="optimizer" element={<ScenarioOptimizer />} />
              <Route path="remediation" element={<RemediationHub />} />
              <Route path="regional-settings" element={<RegionalSettings />} />
              <Route path="leaderboard" element={<RegionalLeaderboard />} />
              <Route path="analytics" element={<PerformanceAnalytics />} />
            </Route>

            {/* Shared profile fallback (unused but kept for safety) */}
            <Route path="/profile" element={<SharedProfile />} />

            {/* 404 catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <XPToast />
      </XPProvider>
    </NotificationProvider>
  );
}

export default App;
