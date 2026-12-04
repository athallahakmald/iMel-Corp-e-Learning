import React from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Mail,
  Building,
  Calendar,
  Clock,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  FileText,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { ACHIEVEMENTS_LIST } from '../data/achievements';

interface ProfileViewProps {
  onNavigate: (view: string) => void;
  onOpenCourse: (courseId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate, onOpenCourse }) => {
  const { currentUser, courses, idpList } = useApp();

  const userEarnedIds = new Set(currentUser.achievementsEarned.map((a) => a.achievementId));
  const userBadges = ACHIEVEMENTS_LIST.filter((a) => userEarnedIds.has(a.id));

  const completedCoursesList = courses.filter((c) =>
    currentUser.completedCourseIds.includes(c.id)
  );

  const userIdp = idpList.find((i) => i.employeeId === currentUser.id);

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-[#246BCE]/20 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#246BCE] uppercase tracking-wider">
                {currentUser.role.toUpperCase()}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">ID: {currentUser.id}</span>
            </div>
            <h1 className="text-xl font-extrabold text-[#142B4A] tracking-tight">
              {currentUser.name}
            </h1>
            <p className="text-xs text-slate-500 font-medium">{currentUser.jobTitle}</p>
            <div className="flex items-center gap-4 text-xs text-slate-500 mt-2 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-slate-400" />
                <span>Divisi {currentUser.division}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{currentUser.email}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Bergabung: {currentUser.joinDate}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('ai-assistant')}
            className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>Konsultasi Jalur Karir AI</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-slate-400 block font-semibold mb-1">TOTAL JAM BELAJAR</span>
          <span className="text-2xl font-extrabold text-[#142B4A]">
            {currentUser.totalLearningHours.toFixed(1)}j
          </span>
          <span className="text-[11px] text-slate-500 block mt-1">Akumulasi valid</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-slate-400 block font-semibold mb-1">JAM BULAN INI</span>
          <span className="text-2xl font-extrabold text-[#246BCE]">
            {currentUser.monthlyLearningHours.toFixed(1)}j
          </span>
          <span className="text-[11px] text-slate-500 block mt-1">Target: {currentUser.monthlyTargetHours}j</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-slate-400 block font-semibold mb-1">MATERI SELESAI</span>
          <span className="text-2xl font-extrabold text-emerald-700">
            {currentUser.completedCourseIds.length}
          </span>
          <span className="text-[11px] text-slate-500 block mt-1">Target: {currentUser.monthlyTargetCourses} modul</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-slate-400 block font-semibold mb-1">LENCANA RESMI</span>
          <span className="text-2xl font-extrabold text-amber-600">
            {userBadges.length}
          </span>
          <span className="text-[11px] text-slate-500 block mt-1">Dari 4 badge iLearn</span>
        </div>
      </div>

      {/* Earned Badges Showcase */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-[#142B4A] flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Lencana Prestasi Pembelajaran ({userBadges.length})</span>
          </h3>
          <button
            onClick={() => onNavigate('achievements')}
            className="text-xs font-semibold text-[#246BCE] hover:underline"
          >
            Lihat Galeri Lengkap
          </button>
        </div>

        {userBadges.length === 0 ? (
          <p className="text-xs text-slate-400 italic">
            Belum ada lencana yang diraih. Selesaikan target bulanan atau eksplorasi minimal 3 kompetensi untuk membuka lencana pertama Anda!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {userBadges.map((b) => (
              <div
                key={b.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#142B4A] to-[#246BCE] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <h4 className="font-bold text-[#142B4A] text-xs">{b.title}</h4>
                  <p className="text-[10px] text-slate-500">{b.badgeName}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* IDP Status Section (if exists) */}
      {userIdp && (
        <div className="bg-white rounded-2xl border border-cyan-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#246BCE]" />
              <h3 className="font-bold text-sm text-[#142B4A]">
                Individual Development Plan (IDP) Aktif
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-100 text-cyan-800">
              {userIdp.status}
            </span>
          </div>

          <p className="text-xs text-slate-700 font-medium">
            <strong>Tujuan Pengembangan: </strong> {userIdp.goal}
          </p>

          <div className="text-xs text-slate-600">
            <strong>Fokus Kompetensi: </strong> {userIdp.targetCompetencies.join(', ')}
          </div>
        </div>
      )}
    </div>
  );
};
