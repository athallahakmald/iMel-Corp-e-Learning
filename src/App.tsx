import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DemoBanner } from './components/layout/DemoBanner';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { CoursePlayerModal } from './components/learning/CoursePlayerModal';
import { EmployeeDashboardView } from './views/EmployeeDashboardView';
import { ManagerDashboardView } from './views/ManagerDashboardView';
import { HRDashboardView } from './views/HRDashboardView';
import { CEODashboardView } from './views/CEODashboardView';
import { CatalogView } from './views/CatalogView';
import { MyLearningView } from './views/MyLearningView';
import { TargetView } from './views/TargetView';
import { AnalyticsView } from './views/AnalyticsView';
import { HRManagementView } from './views/HRManagementView';
import { ProfileView } from './views/ProfileView';
import { AchievementGallery } from './components/achievements/AchievementGallery';
import { LiveMonitoringTable } from './components/monitoring/LiveMonitoringTable';
import { AILearningAssistantView } from './components/ai/AILearningAssistantView';
import { CheckCircle2, AlertCircle, Info, Menu } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentUser, notification, setNotification } = useApp();
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Switch views safely
  const handleNavigate = (view: string) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
  };

  const handleCloseCourseModal = () => {
    setSelectedCourseId(null);
  };

  // Render view depending on activeView & role
  const renderViewContent = () => {
    // Shared common pages
    if (activeView === 'catalog') {
      return <CatalogView onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'my-learning') {
      return <MyLearningView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
    }
    if (activeView === 'target') {
      return <TargetView onNavigate={handleNavigate} />;
    }
    if (activeView === 'achievements') {
      return <AchievementGallery />;
    }
    if (activeView === 'ai-assistant') {
      return <AILearningAssistantView onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'profile') {
      return <ProfileView onNavigate={handleNavigate} onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'analytics' || activeView === 'performance' || activeView === 'division-analytics') {
      return <AnalyticsView />;
    }
    if (activeView === 'live-monitoring') {
      return (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#142B4A]">Live Learning Monitoring</h2>
          <LiveMonitoringTable
            fixedDivision={currentUser.role === 'manager' ? currentUser.division : undefined}
          />
        </div>
      );
    }
    if (activeView === 'team-learning') {
      return <ManagerDashboardView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
    }

    // HR Management subviews
    if (activeView === 'employees-mgmt') {
      return <HRManagementView initialSubTab="employees" onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'catalog-mgmt') {
      return <HRManagementView initialSubTab="catalog" onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'target-mgmt') {
      return <HRManagementView initialSubTab="target" onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'achievements-mgmt') {
      return <HRManagementView initialSubTab="achievements" onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'reports') {
      return <HRManagementView initialSubTab="reports" onOpenCourse={handleOpenCourse} />;
    }
    if (activeView === 'settings') {
      return <HRManagementView initialSubTab="settings" onOpenCourse={handleOpenCourse} />;
    }

    // Dashboard view dynamically mapped to the current logged-in role
    switch (currentUser.role) {
      case 'employee':
        return <EmployeeDashboardView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
      case 'manager':
        return <ManagerDashboardView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
      case 'hr':
        return <HRDashboardView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
      case 'ceo':
        return <CEODashboardView onNavigate={handleNavigate} />;
      default:
        return <EmployeeDashboardView onOpenCourse={handleOpenCourse} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172B4D] flex flex-col font-sans">
      {/* 1. Demo Persona Switcher & Disclaimer Bar */}
      <DemoBanner />

      {/* 2. Top Navigation Bar */}
      <Navbar
        onOpenCourseModal={handleOpenCourse}
        onNavigate={handleNavigate}
        activeView={activeView}
      />

      {/* 3. Main Workspace with Sidebar & Content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {/* Mobile Menu Opener button */}
          <div className="lg:hidden mb-4 flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center gap-2 text-xs font-semibold text-slate-700 p-1"
            >
              <Menu className="w-5 h-5 text-[#246BCE]" />
              <span>Menu Navigasi ({currentUser.role.toUpperCase()})</span>
            </button>
            <span className="text-xs font-bold text-[#142B4A]">{currentUser.name}</span>
          </div>

          {/* Active View Content */}
          {renderViewContent()}
        </main>
      </div>

      {/* 4. Global Interactive Course Player Modal */}
      {selectedCourseId && (
        <CoursePlayerModal
          courseId={selectedCourseId}
          onClose={handleCloseCourseModal}
        />
      )}

      {/* 5. Notification Toast */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 animate-in slide-in-from-bottom-3 duration-200">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg border text-xs font-medium flex items-center gap-3 max-w-md ${
              notification.type === 'success'
                ? 'bg-emerald-900 text-white border-emerald-700'
                : notification.type === 'warning'
                ? 'bg-amber-900 text-white border-amber-700'
                : 'bg-[#142B4A] text-white border-[#246BCE]'
            }`}
          >
            {notification.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            {notification.type === 'warning' && <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />}
            {notification.type === 'info' && <Info className="w-4 h-4 text-cyan-400 shrink-0" />}
            <span className="flex-1 leading-relaxed">{notification.message}</span>
            <button
              onClick={() => setNotification(null)}
              className="text-white/60 hover:text-white ml-1 text-xs"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
