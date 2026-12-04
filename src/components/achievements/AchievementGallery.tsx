import React from 'react';
import { useApp } from '../../context/AppContext';
import { ACHIEVEMENTS_LIST } from '../../data/achievements';
import {
  Award,
  CheckCircle2,
  Lock,
  Flame,
  Compass,
  Calendar,
  Sparkles,
  Info,
} from 'lucide-react';

export const AchievementGallery: React.FC = () => {
  const { currentUser } = useApp();

  const earnedMap = new Map(
    currentUser.achievementsEarned.map((a) => [a.achievementId, a])
  );

  const totalBadges = ACHIEVEMENTS_LIST.length;
  const earnedCount = currentUser.achievementsEarned.length;
  const progressPercent = Math.round((earnedCount / totalBadges) * 100);

  const getBadgeIcon = (id: string, isEarned: boolean) => {
    const iconClass = `w-7 h-7 ${isEarned ? 'text-white' : 'text-slate-400'}`;
    switch (id) {
      case 'monthly_learner':
        return <CheckCircle2 className={iconClass} />;
      case 'consistent_learner':
        return <Flame className={iconClass} />;
      case 'learning_champion':
        return <Award className={iconClass} />;
      case 'skill_explorer':
        return <Compass className={iconClass} />;
      default:
        return <Award className={iconClass} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#142B4A] via-[#1c3c66] to-[#246BCE] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Sistem Penghargaan & Lencana Resmi
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Galeri Achievement & Rewards</h2>
          <p className="text-slate-200 text-xs sm:text-sm mt-1 leading-relaxed">
            Setiap lencana mencerminkan komitmen belajar nyata karyawan iMel Corp. Penghargaan dievaluasi secara otomatis berdasarkan pencapaian target bulanan, keterlibatan konsisten, dan penguasaan multi-kompetensi.
          </p>

          <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-6 text-xs">
            <div>
              <span className="text-slate-300 block text-[11px]">Lencana Diraih</span>
              <span className="text-xl font-extrabold text-cyan-300">
                {earnedCount} <span className="text-xs text-slate-300 font-normal">/ {totalBadges}</span>
              </span>
            </div>
            <div>
              <span className="text-slate-300 block text-[11px]">Kelengkapan Koleksi</span>
              <span className="text-xl font-extrabold text-white">{progressPercent}%</span>
            </div>
            <div>
              <span className="text-slate-300 block text-[11px]">Pemilik Profil</span>
              <span className="text-sm font-semibold text-white">{currentUser.name}</span>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-8 -bottom-8 w-64 h-64 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />
      </div>

      {/* Grid of 4 Core Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ACHIEVEMENTS_LIST.map((ach) => {
          const earnedRecord = earnedMap.get(ach.id);
          const isEarned = !!earnedRecord;

          return (
            <div
              key={ach.id}
              className={`rounded-2xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
                isEarned
                  ? 'bg-white border-emerald-200 shadow-xs hover:shadow-md'
                  : 'bg-slate-50/60 border-slate-200 opacity-85'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                        isEarned
                          ? 'bg-gradient-to-br from-[#142B4A] to-[#246BCE]'
                          : 'bg-slate-200 text-slate-400'
                      }`}
                      style={{
                        background: isEarned
                          ? `linear-gradient(135deg, #142B4A 0%, ${ach.color} 100%)`
                          : undefined,
                      }}
                    >
                      {getBadgeIcon(ach.id, isEarned)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                          {ach.code}
                        </span>
                        {isEarned ? (
                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Tercapai
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Lock className="w-3 h-3 text-slate-400" />
                            Terkunci
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-base text-[#142B4A] mt-0.5">
                        {ach.title}
                      </h3>
                      <div className="text-[11px] font-medium text-slate-500">
                        {ach.badgeName}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {ach.description}
                </p>

                {/* Criteria */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs mb-3">
                  <span className="font-bold text-[#142B4A] block mb-1 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#246BCE]" />
                    Kriteria Kelayakan:
                  </span>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{ach.criteria}</p>
                </div>
              </div>

              {/* Status footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                {isEarned ? (
                  <div className="flex items-center gap-1.5 text-emerald-700 font-semibold text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Diraih pada: {earnedRecord?.dateEarned}</span>
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-400 italic">
                    Belum memenuhi kriteria aktivitas saat ini
                  </div>
                )}
                {isEarned && (
                  <span className="text-[11px] text-[#246BCE] font-bold">Terverifikasi Sistem</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Corporate Guidance Banner */}
      <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-[#246BCE] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#142B4A] block mb-0.5">Integritas Data Achievement:</strong>
          Sistem iLearn tidak memberikan lencana secara artifisial atau sekadar tampilan visual statis. Setiap badge terhubung langsung dengan riwayat sesi belajar terverifikasi di database portal, kalkulasi jam belajar kumulatif, dan sebaran modul antar 7 kompetensi.
        </div>
      </div>
    </div>
  );
};
