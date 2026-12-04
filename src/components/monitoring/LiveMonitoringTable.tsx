import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Division, Employee } from '../../types';
import {
  Activity,
  Search,
  Filter,
  Clock,
  Play,
  Pause,
  AlertCircle,
  CheckCircle2,
  Users,
  Info,
} from 'lucide-react';

interface LiveMonitoringTableProps {
  fixedDivision?: Division; // If set (for Manager), locked to this division
}

export const LiveMonitoringTable: React.FC<LiveMonitoringTableProps> = ({ fixedDivision }) => {
  const { employees, courses, currentUser, startCourseSession, pauseOrStopCurrentSession } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Sedang Belajar' | 'Selesai' | 'Tidak Aktif'>('All');
  const [divisionFilter, setDivisionFilter] = useState<string>(fixedDivision || 'All');

  // Filter list
  const filteredEmployees = employees.filter((emp) => {
    // If fixedDivision is provided (Manager view), only show manager's division
    if (fixedDivision && emp.division !== fixedDivision) return false;
    if (divisionFilter !== 'All' && emp.division !== divisionFilter) return false;
    if (statusFilter !== 'All' && emp.activityStatus !== statusFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = emp.name.toLowerCase().includes(q);
      const matchId = emp.id.toLowerCase().includes(q);
      const matchTitle = emp.jobTitle.toLowerCase().includes(q);
      if (!matchName && !matchId && !matchTitle) return false;
    }
    return true;
  });

  const activeNowCount = employees.filter(
    (e) => (!fixedDivision || e.division === fixedDivision) && e.activityStatus === 'Sedang Belajar'
  ).length;

  const formatSessionDuration = (emp: Employee) => {
    if (emp.activityStatus === 'Sedang Belajar' && emp.activeSession) {
      const mins = Math.floor(emp.activeSession.currentDurationSeconds / 60);
      const secs = emp.activeSession.currentDurationSeconds % 60;
      return `${mins}m ${secs}d`;
    }
    if (emp.activityStatus === 'Selesai') {
      return 'Tuntas Sesi';
    }
    return '—';
  };

  const getCourseTitle = (courseId?: string) => {
    if (!courseId) return '—';
    return courses.find((c) => c.id === courseId)?.title || courseId;
  };

  return (
    <div className="space-y-5">
      {/* Simulation & Privacy Disclaimer Banner */}
      <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
        <Info className="w-5 h-5 text-[#246BCE] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#142B4A] block mb-0.5">
            Kepatuhan & Integritas Live Learning Monitoring (Non-Invasif):
          </strong>
          Pemantauan pembelajaran ini <em>bukan</em> pelacakan aktivitas perangkat atau keystroke karyawan. Sistem hanya mencatat sesi belajar resmi yang dibuka secara sadar di dalam portal iLearn. Tampilan real-time pada prototipe ini disimulasikan melalui central state aplikasi dan langsung sinkron ketika pengguna memulai atau menyelesaikan modul.
        </div>
      </div>

      {/* Header & Filter Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <h3 className="font-bold text-base text-[#142B4A]">
                Live Learning Activity Monitoring
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {fixedDivision
                ? `Memantau aktivitas pembelajaran khusus Divisi ${fixedDivision}`
                : 'Pemantauan lintas seluruh divisi perusahaan secara real-time'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>{activeNowCount} Karyawan Sedang Belajar Aktif</span>
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-slate-100 text-xs">
          {/* Search query */}
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama karyawan, ID (EMP-xxx), atau jabatan..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            />
          </div>

          {/* Division filter (only if not fixed) */}
          {!fixedDivision && (
            <div className="sm:col-span-4">
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
              >
                <option value="All">Semua Divisi (7 Divisi)</option>
                <option value="Technology">Technology</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
                <option value="Business Development">Business Development</option>
                <option value="Corporate Communication">Corporate Communication</option>
              </select>
            </div>
          )}

          {/* Status filter */}
          <div className={fixedDivision ? 'sm:col-span-7' : 'sm:col-span-3'}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            >
              <option value="All">Semua Status Aktivitas</option>
              <option value="Sedang Belajar">Sedang Belajar (Aktif)</option>
              <option value="Selesai">Selesai Belajar</option>
              <option value="Tidak Aktif">Tidak Aktif</option>
            </select>
          </div>
        </div>
      </div>

      {/* Monitoring Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Karyawan</th>
                <th className="py-3 px-4">Divisi & Jabatan</th>
                <th className="py-3 px-4">Materi yang Dipelajari</th>
                <th className="py-3 px-4">Waktu Mulai</th>
                <th className="py-3 px-4">Durasi Sesi</th>
                <th className="py-3 px-4">Status Aktivitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 italic">
                    Tidak ada data karyawan yang sesuai dengan kriteria pencarian.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => {
                  const isCurrentActive = emp.activityStatus === 'Sedang Belajar';
                  const isFinished = emp.activityStatus === 'Selesai';

                  return (
                    <tr
                      key={emp.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isCurrentActive ? 'bg-blue-50/20' : ''
                      }`}
                    >
                      {/* Name & Avatar */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={emp.avatarUrl}
                            alt={emp.name}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200"
                          />
                          <div>
                            <div className="font-bold text-[#142B4A] flex items-center gap-1.5">
                              <span>{emp.name}</span>
                              {emp.id === currentUser.id && (
                                <span className="text-[9px] bg-blue-100 text-[#246BCE] font-bold px-1.5 py-0.2 rounded">
                                  Anda
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">{emp.id}</span>
                          </div>
                        </div>
                      </td>

                      {/* Division & Job */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-700">{emp.division}</div>
                        <div className="text-[10px] text-slate-400 truncate max-w-[180px]">
                          {emp.jobTitle}
                        </div>
                      </td>

                      {/* Course */}
                      <td className="py-3 px-4">
                        {emp.activeSession?.courseId ? (
                          <div className="font-medium text-[#142B4A] line-clamp-1 max-w-xs">
                            {getCourseTitle(emp.activeSession.courseId)}
                          </div>
                        ) : emp.completedCourseIds.length > 0 ? (
                          <div className="text-slate-500 line-clamp-1 max-w-xs">
                            Terakhir: {getCourseTitle(emp.completedCourseIds[emp.completedCourseIds.length - 1])}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Belum ada sesi</span>
                        )}
                      </td>

                      {/* Start Time */}
                      <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                        {emp.activeSession?.startTime
                          ? new Date(emp.activeSession.startTime).toLocaleTimeString('id-ID', {
                              hour: '2-digit',
                              minute: '2-digit',
                            }) + ' WIB'
                          : '—'}
                      </td>

                      {/* Duration */}
                      <td className="py-3 px-4 font-mono font-bold text-slate-700">
                        {formatSessionDuration(emp)}
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        {isCurrentActive ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                            Sedang Belajar
                          </span>
                        ) : isFinished ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#246BCE] border border-blue-200">
                            <CheckCircle2 className="w-3 h-3 text-[#246BCE]" />
                            Selesai
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500">
                            Tidak Aktif
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
