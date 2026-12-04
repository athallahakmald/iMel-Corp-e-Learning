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
  BookOpen,
  Settings,
  FileText,
  BarChart3,
  Activity,
  ArrowRight,
  Plus,
  ShieldCheck,
} from 'lucide-react';

interface HRDashboardViewProps {
  onOpenCourse: (courseId: string) => void;
  onNavigate: (view: string) => void;
}

export const HRDashboardView: React.FC<HRDashboardViewProps> = ({
  onOpenCourse,
  onNavigate,
}) => {
  const { employees, courses, companyTarget, getAllDivisionsMetrics } = useApp();

  const totalEmployees = employees.length;
  const activeLearners = employees.filter((e) => e.monthlyLearningHours > 0).length;
  const companyParticipationRate = Math.round((activeLearners / totalEmployees) * 100);
  const totalCompanyHours = Math.round(
    employees.reduce((acc, e) => acc + e.totalLearningHours, 0) * 10
  ) / 10;
  const avgHoursPerEmployee = Math.round((totalCompanyHours / totalEmployees) * 10) / 10;

  const metTargetCount = employees.filter(
    (e) =>
      e.completedCourseIds.length >= (e.monthlyTargetCourses || companyTarget.targetCourses) &&
      e.monthlyLearningHours >= (e.monthlyTargetHours || companyTarget.targetHours)
  ).length;
  const targetCompletionRate = Math.round((metTargetCount / totalEmployees) * 100);

  const divisionMetricsList = getAllDivisionsMetrics();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#142B4A] via-[#1c3c66] to-[#246BCE] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-400/20 text-rose-300 border border-rose-400/30 uppercase tracking-wider">
              HR & People Operations Control Center
            </span>
            <span className="text-xs text-slate-300 font-medium">iMel Corp.</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Dashboard Pembelajaran Perusahaan
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
            Pusat pengelolaan ekosistem L&D, kurikulum pelatihan, regulasi target bulanan, dan pemantauan aktivitas karyawan seluruh divisi.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            onClick={() => onNavigate('target-mgmt')}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors border border-white/20"
          >
            Atur Target Bulanan
          </button>
          <button
            onClick={() => onNavigate('catalog-mgmt')}
            className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Kelola Katalog</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Karyawan Terdaftar"
          value={`${totalEmployees} Karyawan`}
          subtitle="7 Divisi Operasional Korporat"
          icon={Users}
          accentColor="blue"
        />
        <MetricCard
          title="Tingkat Partisipasi Bulanan"
          value={`${companyParticipationRate}%`}
          subtitle={`${activeLearners} karyawan aktif belajar bulan ini`}
          icon={TrendingUp}
          trend={{ value: '+8.4%', isPositive: true, label: 'vs bulan lalu' }}
          accentColor="cyan"
        />
        <MetricCard
          title="Total Jam Belajar Perusahaan"
          value={`${totalCompanyHours} Jam`}
          subtitle={`Rata-rata: ${avgHoursPerEmployee} jam / karyawan`}
          icon={Clock}
          accentColor="emerald"
        />
        <MetricCard
          title="Pencapaian Target Bulanan"
          value={`${targetCompletionRate}%`}
          subtitle={`${metTargetCount} dari ${totalEmployees} karyawan tuntas`}
          icon={Target}
          trend={{ value: `${companyTarget.targetCourses} materi & ${companyTarget.targetHours} jam` }}
          accentColor="amber"
        />
      </div>

      {/* Division Analytics Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-[#142B4A]">
              Performa & Partisipasi Pembelajaran per Divisi (7 Divisi)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Urutan pemeringkatan berdasarkan tingkat partisipasi dan jam belajar kumulatif
            </p>
          </div>

          <button
            onClick={() => onNavigate('analytics')}
            className="text-xs font-semibold text-[#246BCE] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Buka Analitik Mendalam & Grafik</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Peringkat</th>
                <th className="py-3 px-4">Nama Divisi</th>
                <th className="py-3 px-4">Total Karyawan</th>
                <th className="py-3 px-4">Karyawan Aktif</th>
                <th className="py-3 px-4">Partisipasi</th>
                <th className="py-3 px-4">Rata-rata Jam / Aktif</th>
                <th className="py-3 px-4">Tuntas Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {divisionMetricsList.map((div, idx) => (
                <tr key={div.divisionName} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#142B4A]">
                    #{idx + 1}
                  </td>
                  <td className="py-3 px-4 font-bold text-[#142B4A]">
                    {div.divisionName}
                  </td>
                  <td className="py-3 px-4">{div.totalEmployees} Orang</td>
                  <td className="py-3 px-4 font-semibold text-emerald-700">
                    {div.activeLearners} Orang
                  </td>
                  <td className="py-3 px-4 min-w-[130px]">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-700 w-8">{div.participationRate}%</span>
                      <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#246BCE] h-2 rounded-full"
                          style={{ width: `${div.participationRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-700">
                    {div.avgHoursPerActive} Jam
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {div.targetAchievementRate}% ({div.metTargetCount}/{div.totalEmployees})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Monitoring Section */}
      <div>
        <h3 className="font-bold text-base text-[#142B4A] mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span>Live Learning Monitoring Korporat</span>
        </h3>
        <LiveMonitoringTable />
      </div>
    </div>
  );
};
