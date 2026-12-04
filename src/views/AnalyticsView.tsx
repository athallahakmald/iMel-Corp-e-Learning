import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MetricCard } from '../components/common/MetricCard';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Users,
  Building,
  Calendar,
  Filter,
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

export const AnalyticsView: React.FC = () => {
  const { employees, getAllDivisionsMetrics, getWeeklyTrendData } = useApp();

  const [selectedPeriod, setSelectedPeriod] = useState('Bulan Ini (November 2026)');

  const weeklyData = getWeeklyTrendData();
  const divisionMetricsList = getAllDivisionsMetrics();

  // Weekly KPI summaries
  const latestWeek = weeklyData[weeklyData.length - 1];
  const prevWeek = weeklyData[weeklyData.length - 2];
  const weekOverWeekDelta = Math.round(
    ((latestWeek.totalHours - prevWeek.totalHours) / prevWeek.totalHours) * 100
  );

  const divisionChartData = divisionMetricsList.map((d) => ({
    name: d.divisionName.replace('Corporate ', 'Corp. '),
    partisipasi: d.participationRate,
    jamBelajar: d.totalMonthlyHours,
    rataRataJam: d.avgHoursPerActive,
    tuntasTarget: d.targetAchievementRate,
  }));

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#246BCE] uppercase tracking-wider">
            Business Intelligence & Learning Analytics
          </span>
          <h1 className="text-xl font-extrabold text-[#142B4A] tracking-tight mt-1">
            Analitik Aktivitas Pembelajaran
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Laporan tren aktivitas mingguan dan perbandingan performa 7 divisi operasional iMel Corp.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-400" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="text-xs font-semibold py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:ring-2 focus:ring-[#246BCE]"
          >
            <option value="Bulan Ini (November 2026)">Bulan Ini (November 2026)</option>
            <option value="Kuartal IV 2026">Kuartal IV 2026</option>
            <option value="Kuartal III 2026">Kuartal III 2026</option>
          </select>
        </div>
      </div>

      {/* SECTION 1: WEEKLY LEARNING ACTIVITY ANALYTICS */}
      <div className="space-y-4">
        <h3 className="font-bold text-base text-[#142B4A] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#246BCE]" />
          <span>Aktivitas Pembelajaran Mingguan</span>
        </h3>

        {/* Weekly KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Sesi Pembelajaran / Minggu"
            value={`${latestWeek.sessions} Sesi`}
            subtitle="Sesi aktif tercatat di portal"
            icon={BarChart3}
            trend={{ value: `${weekOverWeekDelta}%`, isPositive: weekOverWeekDelta >= 0, label: 'vs mgg lalu' }}
            accentColor="blue"
          />
          <MetricCard
            title="Karyawan Aktif Belajar"
            value={`${latestWeek.activeEmployees} Karyawan`}
            subtitle="Mencatat durasi belajar minggu ini"
            icon={Users}
            accentColor="cyan"
          />
          <MetricCard
            title="Rata-rata Jam / Karyawan Aktif"
            value={`${(latestWeek.totalHours / (latestWeek.activeEmployees || 1)).toFixed(1)} Jam`}
            subtitle="Efisiensi pemanfaatan waktu belajar"
            icon={Clock}
            accentColor="emerald"
          />
          <MetricCard
            title="Total Jam Belajar Minggu Ini"
            value={`${latestWeek.totalHours} Jam`}
            subtitle="Akumulasi waktu belajar mingguan"
            icon={TrendingUp}
            accentColor="amber"
          />
        </div>

        {/* Weekly Line Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <div className="mb-4">
            <h4 className="font-bold text-sm text-[#142B4A]">
              Tren Jam Belajar & Partisipasi Sesi Mingguan (4 Minggu Terakhir)
            </h4>
            <p className="text-xs text-slate-500">
              Evaluasi konsistensi belajar karyawan iMel Corp. sepanjang bulan berjalan
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '12px', borderColor: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line
                  type="monotone"
                  dataKey="totalHours"
                  name="Total Jam Belajar (Jam)"
                  stroke="#246BCE"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  name="Jumlah Sesi Belajar"
                  stroke="#16A36A"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="activeEmployees"
                  name="Karyawan Aktif Belajar"
                  stroke="#F0A43A"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SECTION 2: LEARNING ACTIVITY BY DIVISION */}
      <div className="space-y-4 pt-2">
        <h3 className="font-bold text-base text-[#142B4A] flex items-center gap-2">
          <Building className="w-4 h-4 text-[#246BCE]" />
          <span>Analisis Aktivitas Pembelajaran Berdasarkan Divisi</span>
        </h3>

        {/* Division Benchmark Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h4 className="font-bold text-sm text-[#142B4A] mb-1">
              Tingkat Partisipasi Belajar per Divisi (%)
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Persentase karyawan aktif yang mengakses materi
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={divisionChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '11px', borderColor: '#e2e8f0' }}
                  />
                  <Bar
                    dataKey="partisipasi"
                    name="Partisipasi (%)"
                    fill="#246BCE"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h4 className="font-bold text-sm text-[#142B4A] mb-1">
              Rata-rata Jam Belajar per Karyawan Aktif
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Intensitas jam belajar karyawan aktif di tiap divisi
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={divisionChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                  <YAxis tick={{ fontSize: 10 }} stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', fontSize: '11px', borderColor: '#e2e8f0' }}
                  />
                  <Bar
                    dataKey="rataRataJam"
                    name="Rata-rata Jam / Karyawan"
                    fill="#16A36A"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Division Detail Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="font-bold text-xs text-[#142B4A] uppercase tracking-wider">
              Tabel Komparasi 7 Divisi Operasional
            </span>
            <span className="text-xs text-slate-500">
              Periode: <strong>{selectedPeriod}</strong>
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Peringkat</th>
                  <th className="py-3 px-4">Divisi</th>
                  <th className="py-3 px-4">Total Karyawan</th>
                  <th className="py-3 px-4">Karyawan Aktif</th>
                  <th className="py-3 px-4">Tingkat Partisipasi</th>
                  <th className="py-3 px-4">Rata-rata Jam/Aktif</th>
                  <th className="py-3 px-4">Rata-rata Modul Selesai</th>
                  <th className="py-3 px-4">Pencapaian Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {divisionMetricsList.map((div, i) => (
                  <tr key={div.divisionName} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#142B4A]">#{i + 1}</td>
                    <td className="py-3 px-4 font-bold text-[#142B4A]">{div.divisionName}</td>
                    <td className="py-3 px-4">{div.totalEmployees} Orang</td>
                    <td className="py-3 px-4 font-semibold text-emerald-700">{div.activeLearners} Orang</td>
                    <td className="py-3 px-4 font-bold text-[#246BCE]">{div.participationRate}%</td>
                    <td className="py-3 px-4 font-mono font-bold">{div.avgHoursPerActive} Jam</td>
                    <td className="py-3 px-4">{div.avgCoursesPerEmployee} Materi</td>
                    <td className="py-3 px-4 font-bold text-slate-800">
                      {div.targetAchievementRate}% ({div.metTargetCount}/{div.totalEmployees})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
