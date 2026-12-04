import React from 'react';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  Target,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Award,
  Calendar,
  Flame,
  ArrowRight,
} from 'lucide-react';

interface TargetViewProps {
  onNavigate: (view: string) => void;
}

export const TargetView: React.FC<TargetViewProps> = ({ onNavigate }) => {
  const { currentUser, companyTarget } = useApp();

  const targetCourses = currentUser.monthlyTargetCourses || companyTarget.targetCourses;
  const completedCourses = currentUser.completedCourseIds.length;
  const remainingCourses = Math.max(0, targetCourses - completedCourses);
  const targetHours = currentUser.monthlyTargetHours || companyTarget.targetHours;
  const realizedHours = currentUser.monthlyLearningHours;
  const remainingHours = Math.max(0, targetHours - realizedHours);

  const hoursPercent = Math.min(100, Math.round((realizedHours / targetHours) * 100));
  const coursesPercent = Math.min(100, Math.round((completedCourses / targetCourses) * 100));
  const combinedPercent = Math.round((hoursPercent + coursesPercent) / 2);

  const targetStatus: 'Belum Dimulai' | 'Sedang Berjalan' | 'Selesai' =
    combinedPercent >= 100
      ? 'Selesai'
      : realizedHours > 0 || completedCourses > 0
      ? 'Sedang Berjalan'
      : 'Belum Dimulai';

  const statusStyle = {
    'Belum Dimulai': 'bg-slate-100 text-slate-700 border-slate-200',
    'Sedang Berjalan': 'bg-blue-50 text-[#246BCE] border-blue-200',
    Selesai: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  }[targetStatus];

  return (
    <div className="space-y-6">
      {/* Target Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#246BCE] uppercase tracking-wider">
              Evaluasi Target Individu
            </span>
            <span className="text-xs text-slate-500 font-medium">Periode {companyTarget.period}</span>
          </div>
          <h1 className="text-xl font-extrabold text-[#142B4A] tracking-tight">
            Target Pembelajaran Bulanan — {currentUser.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Target resmi ditetapkan oleh SDM Korporat: minimal {targetCourses} materi selesai & {targetHours} jam belajar per bulan.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full border ${statusStyle}`}>
            Status: {targetStatus}
          </span>
        </div>
      </div>

      {/* Main Target Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Completed Courses */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#246BCE]" />
                Jumlah Materi Selesai
              </span>
              <span className="text-xs font-bold text-slate-700 font-mono">
                {coursesPercent}%
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-[#142B4A] tracking-tight">
                {completedCourses}
              </span>
              <span className="text-xs text-slate-500">dari target {targetCourses} materi</span>
            </div>

            <ProgressBar
              percentage={coursesPercent}
              size="lg"
              variant="emerald"
              showPercentageLabel={false}
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Sisa materi harus diselesaikan:</span>
            <strong className="text-[#142B4A] font-bold">{remainingCourses} Materi</strong>
          </div>
        </div>

        {/* Card 2: Total Hours */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cyan-600" />
                Realisasi Jam Pembelajaran
              </span>
              <span className="text-xs font-bold text-slate-700 font-mono">
                {hoursPercent}%
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-[#142B4A] tracking-tight">
                {realizedHours.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500">dari target {targetHours} jam belajar</span>
            </div>

            <ProgressBar
              percentage={hoursPercent}
              size="lg"
              variant="blue"
              showPercentageLabel={false}
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Sisa jam belajar harus dicapai:</span>
            <strong className="text-[#142B4A] font-bold">{remainingHours.toFixed(1)} Jam</strong>
          </div>
        </div>
      </div>

      {/* Target Insights & Guidance */}
      <div className="bg-gradient-to-br from-slate-900 to-[#142B4A] text-white rounded-2xl p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Ketercapaian Terpadu: {combinedPercent}%
              </h3>
            </div>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              {targetStatus === 'Selesai'
                ? 'Target bulan ini telah terpenuhi 100%! Selamat, Anda telah memenuhi kriteria lencana Monthly Learner.'
                : 'Pertahankan momentum belajar Anda. Mengalokasikan 30 menit per hari cukup untuk menuntaskan target sebelum akhir bulan.'}
            </p>
          </div>

          <button
            onClick={() => onNavigate('catalog')}
            className="bg-[#246BCE] hover:bg-[#1b55a8] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Pilih Materi di Katalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
