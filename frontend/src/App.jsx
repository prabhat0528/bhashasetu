import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Dedicated Feature Pages
import HomePage from './pages/HomePage';
import StoryStudioPage from './pages/StoryStudioPage';
import QuizArenaPage from './pages/QuizArenaPage';
import TeacherPlannerPage from './pages/TeacherPlannerPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ArchitecturePage from './pages/ArchitecturePage';
import YouTubeRagPage from './pages/YouTubeRagPage';

// Scroll to top on route change helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [currentLang, setCurrentLang] = useState('hi'); // Default: Hindi (हिन्दी)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-white">
        
        {/* Global Multi-Page Navigation Header */}
        <Navbar currentLang={currentLang} onSelectLang={setCurrentLang} />

        {/* Dedicated Route Views */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<HomePage currentLang={currentLang} onSelectLang={setCurrentLang} />}
            />
            <Route
              path="/stories"
              element={<StoryStudioPage currentLang={currentLang} onSelectLang={setCurrentLang} />}
            />
            <Route
              path="/quiz"
              element={<QuizArenaPage currentLang={currentLang} onSelectLang={setCurrentLang} />}
            />
            <Route
              path="/youtube-rag"
              element={<YouTubeRagPage currentLang={currentLang} onSelectLang={setCurrentLang} />}
            />
            <Route
              path="/lesson-planner"
              element={<TeacherPlannerPage />}
            />
            <Route
              path="/progress"
              element={<AnalyticsPage />}
            />
            <Route
              path="/architecture"
              element={<ArchitecturePage />}
            />
            {/* Catch-all redirect to Home */}
            <Route
              path="*"
              element={<HomePage currentLang={currentLang} onSelectLang={setCurrentLang} />}
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer currentLang={currentLang} onSelectLang={setCurrentLang} />
      </div>
    </BrowserRouter>
  );
}
