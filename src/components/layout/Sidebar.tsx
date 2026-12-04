import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Target,
  Award,
  Sparkles,
  User,
  Users,
  Activity,
  BarChart3,
  BookCheck,
  Settings,
  FileText,
  Building,
  TrendingUp,
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}) => {
  const { currentUser } = useApp();

  // Navigation menus per role as specified in brief Section 17
  const getNavItems = () => {
    switch (currentUser.role) {
      case 'employee':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'catalog', label: 'Katalog Pembelajaran', icon: BookOpen },
          { id: 'my-learning', label: 'Pembelajaran Saya', icon: GraduationCap },
          { id: 'target', label: 'Target Pembelajaran', icon: Target },
          { id: 'achievements', label: 'Achievement', icon: Award },
          { id: 'ai-assistant', label: 'AI Learning Assistant', icon: Sparkles, badge: 'AI' },
          { id: 'profile', label: 'Profil Saya', icon: User },
        ];
      case 'manager':
        return [
          { id: 'dashboard', label: 'Dashboard Tim', icon: LayoutDashboard },
          { id: 'team-learning', label: 'Pembelajaran Tim', icon: Users },
          { id: 'live-monitoring', label: 'Live Monitoring', icon: Activity, badge: 'Live' },
          { id: 'analytics', label: 'Analitik Pembelajaran', icon: BarChart3 },
          { id: 'profile', label: 'Profil Saya', icon: User },
        ];
      case 'hr':
        return [
          { id: 'dashboard', label: 'Dashboard HR', icon: LayoutDashboard },
          { id: 'employees-mgmt', label: 'Manajemen Karyawan', icon: Users },
          { id: 'catalog-mgmt', label: 'Manajemen Katalog', icon: BookCheck },
          { id: 'target-mgmt', label: 'Target Pembelajaran', icon: Target },
          { id: 'achievements-mgmt', label: 'Manajemen Achievement', icon: Award },
          { id: 'live-monitoring', label: 'Live Monitoring', icon: Activity, badge: 'Live' },
          { id: 'analytics', label: 'Analitik Pembelajaran', icon: BarChart3 },
          { id: 'reports', label: 'Laporan Pembelajaran', icon: FileText },
          { id: 'settings', label: 'Pengaturan Portal', icon: Settings },
        ];
      case 'ceo':
        return [
          { id: 'dashboard', label: 'Dashboard Eksekutif', icon: LayoutDashboard },
          { id: 'performance', label: 'Performa Pembelajaran', icon: TrendingUp },
          { id: 'division-analytics', label: 'Analitik Divisi', icon: Building },
          { id: 'reports', label: 'Laporan Eksekutif', icon: FileText },
          { id: 'profile', label: 'Profil Saya', icon: User },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-40 w-64 bg-[#142B4A] text-slate-200 flex flex-col justify-between transition-transform duration-200 ease-in-out border-r border-[#1e3a63] ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto py-5 px-3">
          {/* Role header info in sidebar */}
          <div className="px-3 pb-4 mb-4 border-b border-blue-900/50">
            <div className="text-[10px] font-bold tracking-wider uppercase text-cyan-400">
              Hak Akses Portal
            </div>
            <div className="text-sm font-semibold text-white mt-0.5 capitalize flex items-center justify-between">
              <span>{currentUser.role === 'hr' ? 'HR Administrator' : currentUser.role}</span>
              <span className="text-[10px] bg-[#246BCE]/40 text-cyan-200 px-2 py-0.5 rounded-full font-mono border border-cyan-400/20">
                {currentUser.division}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-[#246BCE] text-white shadow-md shadow-blue-950/40 font-semibold'
                      : 'text-slate-300 hover:bg-[#1a3860] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-cyan-300'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded tracking-wide ${
                        item.badge === 'Live'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse'
                          : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom System & Corporate Tagline */}
        <div className="p-4 border-t border-blue-900/50 bg-[#0d1e35]/80">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium text-slate-300">Sistem Operasional Stabil</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            iLearn v2.4 • Integrated L&D Ecosystem for iMel Corp.
          </p>
        </div>
      </aside>
    </>
  );
};
