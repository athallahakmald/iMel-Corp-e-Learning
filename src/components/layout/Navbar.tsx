import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Bell,
  Clock,
  Play,
  Pause,
  Sparkles,
  ExternalLink,
  Search,
  CheckCircle,
} from 'lucide-react';

interface NavbarProps {
  onOpenCourseModal: (courseId: string) => void;
  onNavigate: (view: string) => void;
  activeView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCourseModal, onNavigate, activeView }) => {
  const { currentUser, activeCourseId, activeSessionDuration, pauseOrStopCurrentSession, courses } = useApp();

  const activeCourse = activeCourseId ? courses.find((c) => c.id === activeCourseId) : null;

  // Format seconds into MM:SS or HH:MM:SS
  const formatSeconds = (sec: number) => {
    const hours = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    if (hours > 0) {
      return `${hours}j ${mins}m ${secs}d`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const roleBadgeStyle = {
    employee: 'bg-blue-50 text-[#246BCE] border-blue-200',
    manager: 'bg-amber-50 text-amber-700 border-amber-200',
    hr: 'bg-rose-50 text-rose-700 border-rose-200',
    ceo: 'bg-purple-50 text-purple-700 border-purple-200',
  }[currentUser.role];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#142B4A] to-[#246BCE] flex items-center justify-center text-white shadow-md shadow-blue-900/10 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-cyan-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-[#142B4A]">iLearn</span>
                <span className="text-[10px] bg-slate-100 text-slate-700 font-semibold px-1.5 py-0.5 rounded tracking-wide uppercase border border-slate-200">
                  iMel Corp.
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block tracking-tight">
                Learn Today, Lead Tomorrow.
              </p>
            </div>
          </div>
        </div>

        {/* Live Learning Session Ticker Widget (if active) */}
        {activeCourse && (
          <div className="hidden md:flex items-center gap-3 bg-blue-50/80 border border-[#246BCE]/30 px-3.5 py-1.5 rounded-full shadow-xs animate-in fade-in">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <div className="text-xs">
              <span className="text-slate-500 font-medium">Sesi Belajar: </span>
              <strong className="text-[#142B4A] font-semibold truncate max-w-[180px] inline-block align-bottom">
                {activeCourse.title}
              </strong>
            </div>
            <div className="flex items-center gap-1 font-mono text-xs font-bold text-[#246BCE] bg-white px-2 py-0.5 rounded-full border border-blue-200">
              <Clock className="w-3 h-3 text-[#246BCE]" />
              <span>{formatSeconds(activeSessionDuration)}</span>
            </div>
            <button
              onClick={() => onOpenCourseModal(activeCourse.id)}
              className="text-xs bg-[#246BCE] hover:bg-[#1a55a8] text-white font-medium px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1 shadow-xs"
            >
              <span>Buka Modul</span>
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              onClick={pauseOrStopCurrentSession}
              className="text-xs text-slate-500 hover:text-slate-800 p-1 rounded-full hover:bg-slate-200/50 transition-colors"
              title="Jeda Sesi"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Right side items */}
        <div className="flex items-center gap-3">
          {/* Quick AI Assistant Trigger */}
          <button
            onClick={() => onNavigate('ai-assistant')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-xs ${
              activeView === 'ai-assistant'
                ? 'bg-gradient-to-r from-[#142B4A] to-[#246BCE] text-white shadow-blue-500/20'
                : 'bg-gradient-to-r from-cyan-50 to-blue-50 text-[#142B4A] hover:from-cyan-100 hover:to-blue-100 border border-cyan-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
            <span className="hidden sm:inline">AI Learning Assistant</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* User profile avatar & details */}
          <div
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-2.5 pl-2 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover border-2 border-[#246BCE]/40 shadow-xs"
            />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-[#142B4A] leading-tight truncate max-w-[120px]">
                {currentUser.name}
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border uppercase tracking-wider ${roleBadgeStyle}`}
                >
                  {currentUser.role}
                </span>
                <span className="text-[10px] text-slate-500 truncate max-w-[90px]">
                  {currentUser.division}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
