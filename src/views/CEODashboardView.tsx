import React from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import {
  TrendingUp,
  Clock,
  Target,
  Award,
  Users,
  Building,
  Brain,
  Lightbulb,
  FileText,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

interface CEODashboardViewProps {
  onNavigate: (view: string) => void;
}

export const CEODashboardView: React.FC<CEODashboardViewProps> = ({ onNavigate }) => {
  const { employees, companyTarget, getAllDivisionsMetrics, getWeeklyTrendData } = useApp();

  const totalEmployees = employees.length;
  const activeLearners = employees.filter((e) => e.monthlyLearningHours > 0).length;
  const participationRate = Math.round((activeLearners / totalEmployees) * 100);
  const totalCompanyHours = Math.round(
    employees.reduce((acc, e) => acc + e.totalLearningHours, 0) * 10
  ) / 10;
  const monthlyCompanyHours = Math.round(
    employees.reduce((acc, e) => acc + e.monthlyLearningHours, 0) * 10
  ) / 10;

  const metTargetCount = employees.filter(
    (e) =>
      e.completedCourseIds.length >= (e.monthlyTargetCourses || companyTarget.targetCourses) &&
      e.monthlyLearningHours >= (e.monthlyTargetHours || companyTarget.targetHours)
  ).length;
  const targetCompletionRate = Math.round((metTargetCount / totalEmployees) * 100);

  const divisionMetricsList = getAllDivisionsMetrics();
  const weeklyData = getWeeklyTrendData();

  // Division chart data format
  const divisionChartData = divisionMetricsList.map((d) => ({
    name: d.divisionName.replace('Corporate ', 'Corp. '),
    partisipasi: d.participationRate,
    jamBelajar: d.totalMonthlyHours,
    karyawan: d.totalEmployees,
  }));

  const topDivision = divisionMetricsList[0];
  const lowestDivision = divisionMetricsList[divisionMetricsList.length - 1];

  return (
    <div className="space-y-6">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-[#142B4A] via-[#1a3860] to-[#246BCE] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-400/20 text-purple-300 border border-purple-400/30 uppercase tracking-wider">
              Executive Briefing & Strategic Oversight
            </span>
            <span className="text-xs text-slate-300 font-medium">Periode {companyTarget.period}</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Dashboard Eksekutif — Pembelajaran & Kapabilitas Korporat
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
            Ikhtisar strategis kesiapan kompetensi 32 karyawan iMel Corp. dalam menghadapi disrupsi industri 2030 melalui penguatan Hard Skills & Soft Skills.
          </p>
        </div>

        <button
          onClick={() => onNavigate('reports')}
          className="bg-white hover:bg-slate-100 text-[#142B4A] font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start md:self-auto"
        >
          <FileText className="w-3.5 h-3.5 text-[#246BCE]" />
          <span>Cetak Laporan Eksekutif</span>
        </button>
      </div>

      {/* Strategic KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Jam Belajar Korporat"
          value={`${totalCompanyHours} Jam`}
          subtitle={`Bulan ini: ${monthlyCompanyHours} jam terverifikasi`}
          icon={Clock}
          trend={{ value: '+14.2%', isPositive: true, label: 'MoM' }}
          accentColor="blue"
        />
        <MetricCard
          title="Tingkat Partisipasi Perusahaan"
          value={`${participationRate}%`}
          subtitle={`${activeLearners} dari ${totalEmployees} karyawan aktif`}
          icon={TrendingUp}
          trend={{ value: 'Target: >75%', isPositive: participationRate >= 75 }}
          accentColor="cyan"
        />
        <MetricCard
          title="Tingkat Pencapaian Target"
          value={`${targetCompletionRate}%`}
          subtitle={`${metTargetCount} karyawan telah mencapai target`}
          icon={Target}
          trend={{ value: `${companyTarget.targetCourses} kursus/bln` }}
          accentColor="emerald"
        />
        <MetricCard
          title="Divisi Teraktif"
          value={topDivision.divisionName}
          subtitle={`Partisipasi: ${topDivision.participationRate}% • ${topDivision.totalMonthlyHours} jam`}
          icon={Award}
          trend={{ value: 'Peringkat #1', isPositive: true }}
          accentColor="amber"
        />
      </div>

      {/* Executive Strategic Insights Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="font-bold text-base text-[#142B4A] mb-3 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <span>Executive Insight & Rekomendasi Keputusan Manajemen</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
            <span className="font-bold text-emerald-900 block mb-1">
              1. Sinergi Divisi Unggul ({topDivision.divisionName})
            </span>
            <p className="text-slate-700 leading-relaxed text-[11px]">
              Divisi {topDivision.divisionName} mencatatkan partisipasi tertinggi ({topDivision.participationRate}%) berkat kepemimpinan aktif yang mengintegrasikan kursus ke dalam rutinitas mingguan. Rekomendasi: Gunakan model manajemen divisi ini sebagai <em>benchmark</em> best practice lintas korporat.
            </p>
          </div>

          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
            <span className="font-bold text-amber-900 block mb-1">
              2. Kebutuhan Intervensi ({lowestDivision.divisionName})
            </span>
            <p className="text-slate-700 leading-relaxed text-[11px]">
              Tingkat partisipasi divisi {lowestDivision.divisionName} berada pada {lowestDivision.participationRate}%. Beban operasional proyek perlu disesuaikan dengan alokasi waktu belajar (Time Blocking) agar target bulanan tetap tercapai secara berimbang.
            </p>
          </div>

          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4">
            <span className="font-bold text-[#142B4A] block mb-1">
              3. Kesiapan Kompetensi 2030
            </span>
            <p className="text-slate-700 leading-relaxed text-[11px]">
              Minat terhadap materi Generative AI dan Data Analytics meningkat 60% bulan ini. Karyawan mulai menggabungkan kecakapan teknis dengan soft skills (Kolaborasi Lintas Divisi & Negosiasi), selaras dengan visi strategis iMel Corp.
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row: Weekly Trend & Division Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Trend Chart */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h4 className="font-bold text-sm text-[#142B4A]">
              Tren Jam Belajar & Partisipasi Mingguan
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Aktivitas kumulatif per minggu dalam periode berjalan
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 10 }} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '11px', borderColor: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line
                  type="monotone"
                  dataKey="totalHours"
                  name="Total Jam Belajar"
                  stroke="#246BCE"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="activeEmployees"
                  name="Karyawan Aktif"
                  stroke="#16A36A"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Division Benchmark Chart */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h4 className="font-bold text-sm text-[#142B4A]">
              Perbandingan Jam Belajar Antar Divisi (7 Divisi)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Akumulasi jam pembelajaran bulanan tiap departemen
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={divisionChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 10 }} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '11px', borderColor: '#e2e8f0' }}
                />
                <Bar
                  dataKey="jamBelajar"
                  name="Jam Belajar (Bulan Ini)"
                  fill="#142B4A"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
