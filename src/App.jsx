import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';

import Register from './pages/Register';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Profile from './pages/Profile';
import FavoritesPage from './pages/FavoritesPage';
import Chat from './pages/Chat';
import RecommendationPage from './pages/RecommendationPage';
import Dashboard from './pages/Dashboard';
import UserStats from './pages/UserStats';
     import Playlist from './pages/Playlist';

import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminCourses from "./pages/Admin/AdminCourses";
import AdminUsers from "./pages/Admin/AdminUsers";
import AdminRecommendations from "./pages/Admin/AdminRecommendations";
import QuizPage from './pages/QuizPage';
// import Playlist from './pages/Playlist';
// import PlaylistDetails from './pages/PlaylistDetails';
import { ThemeProvider } from './context/ThemeContext';
import FontSizeFab from './components/FontSizeFab';
import UsageTracker from './components/UsageTracker';
import ProtectedRoute from './components/ProtectedRoute';
import LearningPathDetails from './pages/LearningPathDetails';
import Paths from './pages/Paths';
import { FiDownload } from 'react-icons/fi';
const queryClient = new QueryClient();

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [installEvent, setInstallEvent] = useState(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);
  const [installHintOpen, setInstallHintOpen] = useState(false);

  useEffect(() => {
    const checkInstalled = () => {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)')?.matches ||
        window.navigator?.standalone;
      setIsAppInstalled(Boolean(standalone));
    };

    checkInstalled();

    const onBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallEvent(e);
    };

    const onAppInstalled = () => {
      setIsAppInstalled(true);
      setInstallEvent(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!installHintOpen) return undefined;
    const t = window.setTimeout(() => setInstallHintOpen(false), 7000);
    return () => window.clearTimeout(t);
  }, [installHintOpen]);

  const isAndroid =
    typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent || '');

  const canInstall = Boolean(installEvent) && !isAppInstalled;
  const shouldShowInstallButton = !isAdminRoute && (canInstall || (isAndroid && !isAppInstalled));

  const handleInstall = async () => {
    if (!installEvent) return;
    try {
      await installEvent.prompt();
      await installEvent.userChoice;
    } finally {
      setInstallEvent(null);
    }
  };

  const handleInstallClick = () => {
    if (canInstall) {
      handleInstall();
      return;
    }
    setInstallHintOpen(true);
  };

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <div className="routeTransition" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
         
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile/stats" element={<ProtectedRoute><UserStats /></ProtectedRoute>} />
          <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
          <Route path="/suggestions" element={<ProtectedRoute><RecommendationPage /></ProtectedRoute>} />
        
          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/admin/courses" element={<ProtectedRoute><AdminCourses /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/recommendations" element={<ProtectedRoute><AdminRecommendations /></ProtectedRoute>} />
          
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}/>
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}/>
         
          <Route path="/quiz/:id" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
          {/* <Route path="/playlist" element={<Playlist />} />
          <Route path="/playlist/:id" element={<PlaylistDetails />} /> */}
          <Route path="/courses/:id/playlist" element={<Playlist />} />
           <Route path="/learning-path/:id" element={<LearningPathDetails />} />
          <Route path="/paths" element={<Paths />} />

        </Routes>
      </div>
      {shouldShowInstallButton && (
        <>
          <button
            type="button"
            className="pwaInstallButton"
            onClick={handleInstallClick}
            aria-label="تحميل التطبيق"
            title="تحميل التطبيق"
          >
            <span className="pwaInstallButtonIcon" aria-hidden="true">
              <FiDownload />
            </span>
            <span className="pwaInstallButtonText">تحميل التطبيق</span>
          </button>
          {installHintOpen && !canInstall && (
            <button
              type="button"
              className="pwaInstallHint"
              onClick={() => setInstallHintOpen(false)}
            >
              <div className="pwaInstallHintTitle">تثبيت أندرويد</div>
              <div className="pwaInstallHintText">
                افتح الموقع من Chrome (مو من داخل فيسبوك/إنستغرام)، وتأكد إنك مو Incognito.
                بعدين من ⋮ اختر Add to Home screen / Install app.
              </div>
            </button>
          )}
        </>
      )}
      <FontSizeFab />
      <UsageTracker />
    </>
  );
}

function App() {
  

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Router>
          <AppContent />
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
