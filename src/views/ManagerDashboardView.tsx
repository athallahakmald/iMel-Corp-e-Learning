import React from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import { ProgressBar } from '../components/common/ProgressBar';
import { LiveMonitoringTable } from '../components/monitoring/LiveMonitoringTable';
import {
  Users,
  Clock,
  TrendingUp,
  Target,
  Award,
  AlertTriangle,
  CheckCircle2,
  Activity,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

interface ManagerDashboardViewProps {
  onOpenCourse: (courseId: string) => void;
  onNavigate: (view: string) => void;
}

export const ManagerDashboardView: React.FC<ManagerDashboardViewProps> = ({
  onOpenCourse,
  onNavigate,
}) => {
  const { currentUser, employees, companyTarget, getDivisionMetrics } = useApp();

  const divisionName = currentUser.division;
  const teamMembers = employees.filter((e) => e.division === divisionName);
  const divMetrics = getDivisionMetrics(divisionName);

  // Identify members needing support (unmet monthly target)
  const membersNeedingSupport = teamMembers.filter((e) => {
    const hasMetHours = e.monthlyLearningHours >= (e.monthlyTargetHours || companyTarget.targetHours);
    const hasMetCourses = e.completedCourseIds.length >= (e.monthlyTargetCourses || companyTarget.targetCourses);
    return !hasMetHours || !hasMetCourses;
  });

  const activeLearnersRightNow = teamMembers.filter((e) => e.activityStatus === 'Sedang Belajar');

  return (
    <div className="space-y-6">
      {/* Manager Header Banner */}
      <div className="bg-gradient-to-r from-[#142B4A] via-[#1c3c66] to-[#246BCE] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 uppercase tracking-wider">
              Managerial Dashboard • Divisi {divisionName}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Pemantauan Pembelajaran Tim — {currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
            Pantau perkembangan kompetensi anggota tim {divisionName}, jam belajar kumulatif, pencapaian target bulanan, dan identifikasi kebutuhan dukungan pengembangan.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigate('live-monitoring')}
            className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Activity className="w-4 h-4 animate-pulse" />
            <span>Live Monitoring ({activeLearnersRightNow.length} Aktif)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Karyawan Tim"
          value={`${teamMembers.length} Orang`}
          subtitle={`Anggota resmi divisi ${divisionName}`}
          icon={Users}
          accentColor="blue"
        />
        <MetricCard
          title="Tingkat Partisipasi Belajar"
          value={`${divMetrics.participationRate}%`}
          subtitle={`${divMetrics.activeLearners} karyawan aktif belajar bulan ini`}
          icon={TrendingUp}
          trend={{ value: `${divMetrics.participationRate}%`, isPositive: divMetrics.participationRate >= 70 }}
          accentColor="cyan"
        />
        <MetricCard
          title="Total Jam Belajar Tim"
          value={`${divMetrics.totalMonthlyHours} Jam`}
          subtitle={`Rata-rata: ${divMetrics.avgHoursPerActive} jam / karyawan aktif`}
          icon={Clock}
          accentColor="emerald"
        />
        <MetricCard
          title="Ketercapaian Target Bulanan"
          value={`${divMetrics.targetAchievementRate}%`}
          subtitle={`${divMetrics.metTargetCount} dari ${teamMembers.length} karyawan tuntas`}
          icon={Target}
          trend={{
            value: `${membersNeedingSupport.length} perlu atensi`,
            isPositive: membersNeedingSupport.length === 0,
          }}
          accentColor="amber"
        />
      </div>

      {/* Team Roster Progress Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-[#142B4A]">
              Progres Pembelajaran Anggota Tim ({teamMembers.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan jam belajar, modul selesai, dan status pencapaian target bulanan
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">Batas Target Bulan Ini:</span>
            <span className="font-bold text-[#142B4A] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              {companyTarget.targetCourses} Materi / {companyTarget.targetHours} Jam
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Nama Anggota</th>
                <th className="py-3 px-4">Jabatan</th>
                <th className="py-3 px-4">Materi Selesai</th>
                <th className="py-3 px-4">Jam Belajar Bulanan</th>
                <th className="py-3 px-4">Progres Target</th>
                <th className="py-3 px-4">Lencana</th>
                <th className="py-3 px-4">Status Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teamMembers.map((member) => {
                const targetC = member.monthlyTargetCourses || companyTarget.targetCourses;
                const targetH = member.monthlyTargetHours || companyTarget.targetHours;
                const isMet =
                  member.completedCourseIds.length >= targetC && member.monthlyLearningHours >= targetH;
                const percent = Math.min(
                  100,
                  Math.round(
                    ((member.completedCourseIds.length / targetC) * 50) +
                      ((member.monthlyLearningHours / targetH) * 50)
                  )
                );

                return (
                  <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#142B4A]">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-7 h-7 rounded-full object-cover border border-slate-200"
                        />
                        <span>{member.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-500">{member.jobTitle}</td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {member.completedCourseIds.length} / {targetC}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      {member.monthlyLearningHours.toFixed(1)} / {targetH}j
                    </td>
                    <td className="py-3 px-4 min-w-[140px]">
                      <ProgressBar
                        percentage={percent}
                        size="sm"
                        variant={isMet ? 'emerald' : 'blue'}
                        showPercentageLabel={true}
                      />
                    </td>
                    <td className="py-3 px-4 font-semibold text-amber-600">
                      {member.achievementsEarned.length} 🎖️
                    </td>
                    <td className="py-3 px-4">
                      {isMet ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Target Tercapai
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          <AlertTriangle className="w-3 h-3 text-amber-600" />
                          Belum Capai
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Monitoring Table for this division */}
      <div>
        <h3 className="font-bold text-base text-[#142B4A] mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600" />
          <span>Aktivitas Belajar Real-Time Tim {divisionName}</span>
        </h3>
        <LiveMonitoringTable fixedDivision={divisionName} />
      </div>
    </div>
  );
};
