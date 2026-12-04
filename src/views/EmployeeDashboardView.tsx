import React from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import { ProgressBar } from '../components/common/ProgressBar';
import { CourseCard } from '../components/learning/CourseCard';
import {
  Clock,
  BookOpen,
  Target,
  Award,
  Sparkles,
  Play,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Flame,
  Calendar,
} from 'lucide-react';

interface EmployeeDashboardViewProps {
  onOpenCourse: (courseId: string) => void;
  onNavigate: (view: string) => void;
}

export const EmployeeDashboardView: React.FC<EmployeeDashboardViewProps> = ({
  onOpenCourse,
  onNavigate,
}) => {
  const { currentUser, courses, companyTarget, activeCourseId, activeSessionDuration } = useApp();

  const activeCourse = activeCourseId ? courses.find((c) => c.id === activeCourseId) : null;

  // Monthly target calculations
  const completedCount = currentUser.completedCourseIds.length;
  const targetCourses = currentUser.monthlyTargetCourses || companyTarget.targetCourses;
  const remainingCourses = Math.max(0, targetCourses - completedCount);
  const targetHours = currentUser.monthlyTargetHours || companyTarget.targetHours;
  const realizedHours = currentUser.monthlyLearningHours;
  const hoursProgressPercent = Math.min(100, Math.round((realizedHours / targetHours) * 100));
  const coursesProgressPercent = Math.min(100, Math.round((completedCount / targetCourses) * 100));
  const overallTargetPercent = Math.round((hoursProgressPercent + coursesProgressPercent) / 2);

  const targetStatus: 'Belum Dimulai' | 'Sedang Berjalan' | 'Selesai' =
    overallTargetPercent >= 100
      ? 'Selesai'
      : realizedHours > 0 || completedCount > 0
      ? 'Sedang Berjalan'
      : 'Belum Dimulai';

  const statusBadge = {
    'Belum Dimulai': 'bg-slate-100 text-slate-600 border-slate-200',
    'Sedang Berjalan': 'bg-blue-50 text-[#246BCE] border-blue-200',
    Selesai: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  }[targetStatus];

  // In-progress courses
  const inProgressCourses = courses.filter((c) =>
    currentUser.inProgressCourseIds.includes(c.id)
  );

  // Recommended courses for employee (based on division or uncompleted high-rated)
  const recommendedCourses = courses
    .filter((c) => !currentUser.completedCourseIds.includes(c.id))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Greeting Banner */}
      <div className="bg-gradient-to-r from-[#142B4A] via-[#1c3c66] to-[#246BCE] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 uppercase tracking-wider">
              {currentUser.division} Division
            </span>
            <span className="text-xs text-slate-300 font-medium">
              Periode {companyTarget.period}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Selamat Datang, {currentUser.name}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
            Terus asah kompetensi digital dan kepemimpinan Anda. Setiap jam pembelajaran mendekatkan Anda pada penguasaan keterampilan masa depan 2030.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('catalog')}
            className="bg-white hover:bg-slate-100 text-[#142B4A] font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#246BCE]" />
            <span>Katalog Pembelajaran</span>
          </button>
          <button
            onClick={() => onNavigate('ai-assistant')}
            className="bg-cyan-500 hover:bg-cyan-400 text-[#142B4A] font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Assistant</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Jam Belajar"
          value={`${currentUser.totalLearningHours.toFixed(1)} Jam`}
          subtitle="Akumulasi seluruh sesi terverifikasi"
          icon={Clock}
          trend={{ value: `+${currentUser.weeklyLearningHours.toFixed(1)}j`, isPositive: true, label: 'minggu ini' }}
          accentColor="blue"
        />
        <MetricCard
          title="Jam Belajar Bulanan"
          value={`${currentUser.monthlyLearningHours.toFixed(1)} / ${targetHours} Jam`}
          subtitle={`Target bulanan: ${targetHours} jam`}
          icon={TrendingUp}
          trend={{ value: `${hoursProgressPercent}%`, isPositive: hoursProgressPercent >= 75 }}
          accentColor="cyan"
        />
        <MetricCard
          title="Materi Diselesaikan"
          value={`${completedCount} Materi`}
          subtitle={`Sisa target: ${remainingCourses} materi`}
          icon={BookOpen}
          trend={{ value: `${coursesProgressPercent}%`, isPositive: coursesProgressPercent >= 75 }}
          accentColor="emerald"
        />
        <MetricCard
          title="Achievement Diraih"
          value={`${currentUser.achievementsEarned.length} Lencana`}
          subtitle="Dari 4 lencana resmi iLearn"
          icon={Award}
          trend={{ value: 'Terverifikasi', isPositive: true }}
          accentColor="amber"
        />
      </div>

      {/* Monthly Target Focus Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#246BCE]" />
              <h2 className="font-bold text-base text-[#142B4A]">
                Target Pembelajaran Bulanan ({companyTarget.period})
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Target standar korporat yang ditetapkan oleh Manajemen SDM iMel Corp.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusBadge}`}>
              Status: {targetStatus}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Progress metric 1 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-500 mb-1">Capaian Jam Belajar</div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-[#142B4A]">
                {currentUser.monthlyLearningHours.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500">/ {targetHours} Jam</span>
            </div>
            <ProgressBar
              percentage={hoursProgressPercent}
              size="md"
              variant="blue"
              showPercentageLabel={false}
            />
            <div className="text-[11px] text-slate-500 mt-2 flex justify-between">
              <span>Progres Jam</span>
              <span className="font-bold text-[#142B4A]">{hoursProgressPercent}%</span>
            </div>
          </div>

          {/* Progress metric 2 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-slate-500 mb-1">Penyelesaian Materi</div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-[#142B4A]">{completedCount}</span>
              <span className="text-xs text-slate-500">/ {targetCourses} Materi Selesai</span>
            </div>
            <ProgressBar
              percentage={coursesProgressPercent}
              size="md"
              variant="emerald"
              showPercentageLabel={false}
            />
            <div className="text-[11px] text-slate-500 mt-2 flex justify-between">
              <span>Sisa yang Harus Diselesaikan</span>
              <span className="font-bold text-[#142B4A]">{remainingCourses} Materi</span>
            </div>
          </div>

          {/* Overall status action */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-[#142B4A] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                Indeks Capaian Terpadu
              </div>
              <div className="text-3xl font-extrabold text-[#246BCE] tracking-tight">
                {overallTargetPercent}%
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                {targetStatus === 'Selesai'
                  ? 'Luar biasa! Anda telah memenuhi target pembelajaran bulan ini dan berhak atas badge Monthly Learner.'
                  : `Kurang ${remainingCourses} materi dan ${(Math.max(0, targetHours - realizedHours)).toFixed(1)} jam untuk menyelesaikan target bulan ini.`}
              </p>
            </div>

            <button
              onClick={() => onNavigate('target')}
              className="mt-3 text-xs font-bold text-[#246BCE] hover:text-[#1a55a8] flex items-center gap-1 self-start"
            >
              <span>Detail Target & Riwayat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Currently In Progress or Active Course */}
      {inProgressCourses.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-[#142B4A] flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#246BCE]"></span>
              </span>
              Materi yang Sedang Dipelajari ({inProgressCourses.length})
            </h3>
            <button
              onClick={() => onNavigate('my-learning')}
              className="text-xs font-semibold text-[#246BCE] hover:underline flex items-center gap-1"
            >
              <span>Lihat Pembelajaran Saya</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inProgressCourses.map((crs) => (
              <CourseCard key={crs.id} course={crs} onOpen={onOpenCourse} />
            ))}
          </div>
        </div>
      )}

      {/* AI Personalized Recommendations Section */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <h3 className="font-bold text-base text-[#142B4A]">
                Rekomendasi Pembelajaran untuk {currentUser.division}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Materi terkurasi berdasarkan profil jabatan Anda ({currentUser.jobTitle}) dan kebutuhan industri 2030
            </p>
          </div>

          <button
            onClick={() => onNavigate('ai-assistant')}
            className="text-xs bg-[#142B4A] hover:bg-[#1a3860] text-white font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Minta Saran AI Personal</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendedCourses.map((crs) => (
            <CourseCard key={crs.id} course={crs} onOpen={onOpenCourse} />
          ))}
        </div>
      </div>
    </div>
  );
};
