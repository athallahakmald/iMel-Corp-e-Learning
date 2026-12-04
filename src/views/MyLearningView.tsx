import React from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/learning/CourseCard';
import {
  Clock,
  BookOpen,
  CheckCircle2,
  Play,
  RotateCw,
  Award,
  Layers,
  Calendar,
  Sparkles,
} from 'lucide-react';

interface MyLearningViewProps {
  onOpenCourse: (courseId: string) => void;
  onNavigate: (view: string) => void;
}

export const MyLearningView: React.FC<MyLearningViewProps> = ({
  onOpenCourse,
  onNavigate,
}) => {
  const { currentUser, courses, learningSessions } = useApp();

  const inProgressCourses = courses.filter((c) =>
    currentUser.inProgressCourseIds.includes(c.id)
  );

  const completedCourses = courses.filter((c) =>
    currentUser.completedCourseIds.includes(c.id)
  );

  // Group hours per competency for current user
  const competencyHoursMap: Record<string, number> = {};
  completedCourses.forEach((c) => {
    competencyHoursMap[c.competency] =
      (competencyHoursMap[c.competency] || 0) + (c.estimatedDurationHours || 2.0);
  });

  const mySessions = learningSessions.filter((s) => s.employeeId === currentUser.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#246BCE] border border-blue-200 uppercase tracking-wider">
            Portofolio Belajar Pribadi
          </span>
          <h1 className="text-xl font-extrabold text-[#142B4A] tracking-tight mt-1">
            Pembelajaran Saya — {currentUser.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar materi aktif, riwayat penyelesaian modul, dan sebaran jam belajar per kompetensi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-center">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Jam</span>
            <span className="text-lg font-extrabold text-[#142B4A]">
              {currentUser.totalLearningHours.toFixed(1)}j
            </span>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl text-center">
            <span className="text-[10px] text-emerald-700 block uppercase font-bold">Materi Selesai</span>
            <span className="text-lg font-extrabold text-emerald-800">
              {completedCourses.length}
            </span>
          </div>
        </div>
      </div>

      {/* Competency Hours Distribution Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="font-bold text-sm text-[#142B4A] mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#246BCE]" />
          <span>Distribusi Jam Belajar Berdasarkan Kompetensi</span>
        </h3>
        {Object.keys(competencyHoursMap).length === 0 ? (
          <p className="text-xs text-slate-400 italic">
            Belum ada jam belajar tercatat dari modul selesai. Selesaikan materi untuk melihat sebaran kompetensi.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
            {Object.entries(competencyHoursMap).map(([comp, hrs]) => (
              <div key={comp} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="text-[10px] text-slate-500 font-semibold block uppercase">
                  {comp}
                </span>
                <span className="text-lg font-extrabold text-[#142B4A] mt-0.5 block">
                  {hrs.toFixed(1)} Jam
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* In-Progress Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#142B4A] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#246BCE]"></span>
            <span>Materi Sedang Berjalan ({inProgressCourses.length})</span>
          </h3>
        </div>

        {inProgressCourses.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
            Tidak ada materi yang sedang berjalan. Buka{' '}
            <button
              onClick={() => onNavigate('catalog')}
              className="text-[#246BCE] font-bold hover:underline"
            >
              Katalog Pembelajaran
            </button>{' '}
            untuk memulai modul baru!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inProgressCourses.map((c) => (
              <CourseCard key={c.id} course={c} onOpen={onOpenCourse} />
            ))}
          </div>
        )}
      </div>

      {/* Completed Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#142B4A] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Materi yang Berhasil Diselesaikan ({completedCourses.length})</span>
          </h3>
        </div>

        {completedCourses.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
            Belum ada materi yang selesai. Selesaikan kuis dan latihan untuk mencatat jam belajar!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedCourses.map((c) => (
              <CourseCard key={c.id} course={c} onOpen={onOpenCourse} />
            ))}
          </div>
        )}
      </div>

      {/* Session History Log */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
        <h3 className="font-bold text-sm text-[#142B4A] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span>Riwayat Aktivitas Sesi Belajar ({mySessions.length})</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Tanggal</th>
                <th className="py-2.5 px-3">Materi</th>
                <th className="py-2.5 px-3">Waktu Mulai</th>
                <th className="py-2.5 px-3">Durasi</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mySessions.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/80">
                  <td className="py-2.5 px-3 font-mono">{s.date}</td>
                  <td className="py-2.5 px-3 font-semibold text-[#142B4A]">{s.courseTitle}</td>
                  <td className="py-2.5 px-3 font-mono text-[11px]">
                    {new Date(s.startTime).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    WIB
                  </td>
                  <td className="py-2.5 px-3 font-mono">{s.durationMinutes} Menit</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        s.status === 'Sedang Belajar'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : s.status === 'Selesai'
                          ? 'bg-blue-50 text-[#246BCE] border border-blue-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
