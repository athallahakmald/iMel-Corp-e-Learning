import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Course, Employee, Division, Competency } from '../types';
import {
  Users,
  Plus,
  BookOpen,
  Target,
  Award,
  Settings,
  FileText,
  Trash2,
  Edit2,
  Check,
  Save,
  RotateCcw,
  Search,
  CheckCircle2,
  Printer,
  Download,
} from 'lucide-react';
import { ACHIEVEMENTS_LIST } from '../data/achievements';

interface HRManagementViewProps {
  initialSubTab?: 'employees' | 'catalog' | 'target' | 'achievements' | 'reports' | 'settings';
  onOpenCourse: (courseId: string) => void;
}

export const HRManagementView: React.FC<HRManagementViewProps> = ({
  initialSubTab = 'employees',
  onOpenCourse,
}) => {
  const {
    employees,
    courses,
    companyTarget,
    addCourse,
    deleteCourse,
    addEmployee,
    updateEmployee,
    updateCompanyTarget,
    resetAllData,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'employees' | 'catalog' | 'target' | 'achievements' | 'reports' | 'settings'>(
    initialSubTab
  );

  // Search query for employees & courses
  const [empSearch, setEmpSearch] = useState('');
  const [courseSearch, setCourseSearch] = useState('');

  // Target form
  const [targetCoursesInput, setTargetCoursesInput] = useState(companyTarget.targetCourses);
  const [targetHoursInput, setTargetHoursInput] = useState(companyTarget.targetHours);

  // New Employee Modal state
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpEmail, setNewEmpEmail] = useState('');
  const [newEmpRole, setNewEmpRole] = useState<'employee' | 'manager' | 'hr' | 'ceo'>('employee');
  const [newEmpDivision, setNewEmpDivision] = useState<Division>('Technology');
  const [newEmpTitle, setNewEmpTitle] = useState('');

  // New Course Modal state
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseCategory, setNewCourseCategory] = useState<'Hard Skills' | 'Soft Skills'>('Hard Skills');
  const [newCourseCompetency, setNewCourseCompetency] = useState<Competency>('AI & Big Data');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseDuration, setNewCourseDuration] = useState(2.0);
  const [newCourseDifficulty, setNewCourseDifficulty] = useState<'Pemula' | 'Menengah' | 'Lanjutan'>('Pemula');

  // Handle Save New Employee
  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName.trim()) return;

    addEmployee({
      name: newEmpName,
      email: newEmpEmail || `${newEmpName.toLowerCase().replace(/\s+/g, '.')}@imelcorp.com`,
      role: newEmpRole,
      division: newEmpDivision,
      jobTitle: newEmpTitle || 'Associate Staff',
    });

    setShowAddEmpModal(false);
    setNewEmpName('');
    setNewEmpEmail('');
    setNewEmpTitle('');
  };

  // Handle Save New Course
  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle.trim()) return;

    const courseObj: Course = {
      id: `crs-custom-${Date.now()}`,
      title: newCourseTitle,
      category: newCourseCategory,
      competency: newCourseCompetency,
      description: newCourseDesc || 'Materi pembelajaran kurikulum korporat iMel Corp.',
      learningObjectives: [
        'Memahami kerangka dasar dan penerapan praktis dalam pekerjaan.',
        'Meningkatkan efisiensi kerja tim lintas fungsi.',
      ],
      estimatedDurationHours: Number(newCourseDuration) || 2.0,
      difficulty: newCourseDifficulty,
      format: 'E-Learning Interaktif',
      iconName: 'BookOpen',
      completionCriteria: 'Menyelesaikan modul dan kuis evaluasi 80%.',
      enrolledCount: 1,
      rating: 5.0,
      modules: [
        {
          id: `mod-custom-${Date.now()}-1`,
          title: 'Pengantar & Konsep Utama',
          durationMinutes: 45,
          contentType: 'text',
          content: 'Materi ini dirancang untuk memberikan fondasi konseptual yang kuat dalam transformasi kompetensi digital.',
          keyPoints: ['Prinsip efisiensi kerja.', 'Penerapan langsung pada tugas divisi.'],
        },
      ],
    };

    addCourse(courseObj);
    setShowAddCourseModal(false);
    setNewCourseTitle('');
    setNewCourseDesc('');
  };

  const handleUpdateTarget = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyTarget(Number(targetCoursesInput), Number(targetHoursInput));
  };

  const filteredEmployees = employees.filter((e) => {
    if (!empSearch.trim()) return true;
    const q = empSearch.toLowerCase();
    return e.name.toLowerCase().includes(q) || e.division.toLowerCase().includes(q) || e.jobTitle.toLowerCase().includes(q);
  });

  const filteredCourses = courses.filter((c) => {
    if (!courseSearch.trim()) return true;
    const q = courseSearch.toLowerCase();
    return c.title.toLowerCase().includes(q) || c.competency.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Tab Navigation for HR Management Views */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs flex items-center gap-1.5 overflow-x-auto text-xs">
        {[
          { id: 'employees', label: 'Manajemen Karyawan', icon: Users },
          { id: 'catalog', label: 'Manajemen Katalog', icon: BookOpen },
          { id: 'target', label: 'Pengaturan Target', icon: Target },
          { id: 'achievements', label: 'Kriteria Achievement', icon: Award },
          { id: 'reports', label: 'Laporan Pembelajaran', icon: FileText },
          { id: 'settings', label: 'Pengaturan Portal', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold transition-colors shrink-0 ${
                isActive
                  ? 'bg-[#142B4A] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. EMPLOYEE MANAGEMENT */}
      {activeTab === 'employees' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#142B4A]">
                Database Karyawan iMel Corp. ({employees.length} Karyawan)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Kelola data karyawan, penetapan divisi, jabatan, dan hak akses portal
              </p>
            </div>

            <button
              onClick={() => setShowAddEmpModal(true)}
              className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Karyawan</span>
            </button>
          </div>

          <div className="relative text-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={empSearch}
              onChange={(e) => setEmpSearch(e.target.value)}
              placeholder="Cari karyawan berdasarkan nama, jabatan, divisi..."
              className="w-full sm:w-80 pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Karyawan</th>
                  <th className="py-3 px-4">Divisi & Jabatan</th>
                  <th className="py-3 px-4">Hak Akses Role</th>
                  <th className="py-3 px-4">Total Jam</th>
                  <th className="py-3 px-4">Materi Selesai</th>
                  <th className="py-3 px-4">Lencana</th>
                  <th className="py-3 px-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-[#142B4A]">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={emp.avatarUrl}
                          alt={emp.name}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <div>{emp.name}</div>
                          <span className="text-[10px] text-slate-400 font-mono">{emp.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-700">{emp.division}</div>
                      <div className="text-[10px] text-slate-400">{emp.jobTitle}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          emp.role === 'ceo'
                            ? 'bg-purple-100 text-purple-700'
                            : emp.role === 'hr'
                            ? 'bg-rose-100 text-rose-700'
                            : emp.role === 'manager'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {emp.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-700">
                      {emp.totalLearningHours.toFixed(1)}j
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {emp.completedCourseIds.length} Materi
                    </td>
                    <td className="py-3 px-4 font-semibold text-amber-600">
                      {emp.achievementsEarned.length} 🎖️
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={emp.role}
                        onChange={(e) => updateEmployee(emp.id, { role: e.target.value as any })}
                        className="text-[11px] font-medium py-1 px-2 rounded border border-slate-300 bg-white"
                      >
                        <option value="employee">Employee</option>
                        <option value="manager">Manager</option>
                        <option value="hr">HR Admin</option>
                        <option value="ceo">CEO</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. CATALOG MANAGEMENT */}
      {activeTab === 'catalog' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#142B4A]">
                Manajemen Katalog Materi Pembelajaran ({courses.length} Kursus)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tambah kurikulum baru, sunting modul, atau hapus materi dari katalog
              </p>
            </div>

            <button
              onClick={() => setShowAddCourseModal(true)}
              className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Materi Baru</span>
            </button>
          </div>

          <div className="relative text-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              placeholder="Cari materi pembelajaran..."
              className="w-full sm:w-80 pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Judul Materi</th>
                  <th className="py-3 px-4">Kategori & Kompetensi</th>
                  <th className="py-3 px-4">Tingkat</th>
                  <th className="py-3 px-4">Durasi</th>
                  <th className="py-3 px-4">Modul</th>
                  <th className="py-3 px-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-[#142B4A] max-w-xs">
                      <div className="line-clamp-1">{c.title}</div>
                      <span className="text-[10px] text-slate-400 font-mono">{c.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-700">{c.competency}</span>
                      <span className="text-[10px] text-slate-400 block">{c.category}</span>
                    </td>
                    <td className="py-3 px-4">{c.difficulty}</td>
                    <td className="py-3 px-4 font-mono">{c.estimatedDurationHours} Jam</td>
                    <td className="py-3 px-4">{c.modules.length} Modul</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenCourse(c.id)}
                          className="text-[#246BCE] hover:underline font-semibold"
                        >
                          Lihat
                        </button>
                        <span className="text-slate-300">|</span>
                        <button
                          onClick={() => {
                            if (confirm(`Hapus materi "${c.title}" dari katalog?`)) {
                              deleteCourse(c.id);
                            }
                          }}
                          className="text-rose-600 hover:text-rose-800 p-1"
                          title="Hapus Materi"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. TARGET CONFIGURATION */}
      {activeTab === 'target' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs max-w-2xl space-y-5">
          <div>
            <h2 className="text-base font-bold text-[#142B4A]">
              Pengaturan Target Pembelajaran Bulanan Korporat
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Kebijakan batas minimal penyelesaian materi dan jam belajar bagi seluruh karyawan iMel Corp.
            </p>
          </div>

          <form onSubmit={handleUpdateTarget} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Target Materi Selesai per Bulan:
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={targetCoursesInput}
                onChange={(e) => setTargetCoursesInput(Number(e.target.value))}
                className="w-full sm:w-60 p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#246BCE]"
              />
              <span className="text-[11px] text-slate-400 block mt-1">Standar awal: 4 materi per bulan</span>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Target Jam Belajar per Bulan:
              </label>
              <input
                type="number"
                min={1}
                max={40}
                step={0.5}
                value={targetHoursInput}
                onChange={(e) => setTargetHoursInput(Number(e.target.value))}
                className="w-full sm:w-60 p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#246BCE]"
              />
              <span className="text-[11px] text-slate-400 block mt-1">Standar awal: 8 jam per bulan</span>
            </div>

            <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-[11px] text-slate-600">
              Pembaruan target ini akan otomatis diaplikasikan ke seluruh dashboard karyawan dan memutakhirkan kalkulasi status target bulanan secara real-time.
            </div>

            <button
              type="submit"
              className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan & Terapkan Kebijakan Target</span>
            </button>
          </form>
        </div>
      )}

      {/* 4. ACHIEVEMENTS CRITERIA MANAGEMENT */}
      {activeTab === 'achievements' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-base font-bold text-[#142B4A] mb-1">
              Kriteria & Audit Sistem Achievement
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Konfigurasi empat achievement resmi iLearn sesuai spesifikasi Master Prompt iMel Corp.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ACHIEVEMENTS_LIST.map((ach) => {
                const awardees = employees.filter((e) =>
                  e.achievementsEarned.some((a) => a.achievementId === ach.id)
                ).length;

                return (
                  <div key={ach.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-[#142B4A] text-sm">{ach.title}</span>
                      <span className="font-mono text-[10px] text-slate-400 font-bold">{ach.code}</span>
                    </div>
                    <p className="text-slate-600 mb-2 leading-relaxed">{ach.description}</p>
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-[11px] mb-2">
                      <strong className="text-slate-700">Kriteria Evaluasi Sistem: </strong>
                      {ach.criteria}
                    </div>
                    <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{awardees} Karyawan telah memperoleh lencana ini</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 5. REPORTS & EXPORT */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-[#142B4A]">
                Laporan Eksekutif Pembelajaran & Pengembangan Karyawan
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Dokumen kompilasi resmi untuk evaluasi Direksi dan pimpinan unit bisnis
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="bg-[#142B4A] hover:bg-[#1a3860] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>

          {/* Printable Report Summary */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4 text-xs print:p-0 print:border-none">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <span className="font-extrabold text-base text-[#142B4A]">iLearn by iMel Corp.</span>
                <p className="text-[10px] text-slate-500">Integrated Learning & Development Portal</p>
              </div>
              <div className="text-right text-[11px] text-slate-500">
                <div>Periode: <strong>{companyTarget.period}</strong></div>
                <div>Tanggal Cetak: {new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-bold">TOTAL KARYAWAN</span>
                <span className="text-lg font-extrabold text-[#142B4A]">{employees.length}</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-bold">PARTISIPASI BULANAN</span>
                <span className="text-lg font-extrabold text-[#246BCE]">
                  {Math.round((employees.filter((e) => e.monthlyLearningHours > 0).length / employees.length) * 100)}%
                </span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-bold">TOTAL JAM BELAJAR</span>
                <span className="text-lg font-extrabold text-emerald-700">
                  {Math.round(employees.reduce((a, b) => a + b.totalLearningHours, 0))} Jam
                </span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-bold">TOTAL KURSUS KATALOG</span>
                <span className="text-lg font-extrabold text-purple-700">{courses.length} Kursus</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-600 leading-relaxed">
              <strong>Catatan Evaluasi:</strong> Seluruh data di atas mencerminkan aktivitas pembelajaran 32 karyawan dalam 7 divisi operasional iMel Corp. Karyawan yang telah menyelesaikan target bulanan berhak atas nominasi reward kompetensi kuartalan.
            </div>
          </div>
        </div>
      )}

      {/* 6. SETTINGS & SYSTEM VALIDATION */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs max-w-2xl space-y-5">
          <div>
            <h2 className="text-base font-bold text-[#142B4A]">
              Pengaturan Sistem Prototipe & Verifikasi Integrasi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Informasi arsitektur aplikasi, single source of truth, dan reset database prototipe
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800">Versi Portal:</span>
                <div className="text-[11px] text-slate-500">iLearn Enterprise v2.4 (React + TS + Tailwind v4)</div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                Active & Stable
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800">AI Engine:</span>
                <div className="text-[11px] text-slate-500">Google Gemini 3.8 Flash SDK (@google/genai) via server-side proxy</div>
              </div>
              <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                Server-Side
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800">Penyimpanan Prototipe:</span>
                <div className="text-[11px] text-slate-500">Single Source of Truth terhubung State & LocalStorage</div>
              </div>
              <span className="bg-cyan-100 text-cyan-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                Synchronized
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                if (confirm('Reset seluruh data ke kondisi awal mock default?')) {
                  resetAllData();
                }
              }}
              className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs px-4 py-2.5 rounded-xl border border-rose-200 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Seluruh Data Prototype ke Default</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal: Add Employee */}
      {showAddEmpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <h3 className="text-base font-bold text-[#142B4A]">Tambah Karyawan Baru</h3>
            <form onSubmit={handleSaveEmployee} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nama Lengkap:</label>
                <input
                  type="text"
                  required
                  value={newEmpName}
                  onChange={(e) => setNewEmpName(e.target.value)}
                  placeholder="Contoh: Dimas Anggara"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Email Kantor:</label>
                <input
                  type="email"
                  value={newEmpEmail}
                  onChange={(e) => setNewEmpEmail(e.target.value)}
                  placeholder="dimas.anggara@imelcorp.com"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Divisi:</label>
                  <select
                    value={newEmpDivision}
                    onChange={(e) => setNewEmpDivision(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                    <option value="Business Development">Business Development</option>
                    <option value="Corporate Communication">Corporate Communication</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Role Akses:</label>
                  <select
                    value={newEmpRole}
                    onChange={(e) => setNewEmpRole(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="hr">HR Admin</option>
                    <option value="ceo">CEO</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Nama Jabatan:</label>
                <input
                  type="text"
                  value={newEmpTitle}
                  onChange={(e) => setNewEmpTitle(e.target.value)}
                  placeholder="Contoh: Data Engineer Specialist"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddEmpModal(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold px-4 py-2 rounded-lg shadow-xs"
                >
                  Simpan Karyawan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Course */}
      {showAddCourseModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <h3 className="text-base font-bold text-[#142B4A]">Tambah Materi Katalog Baru</h3>
            <form onSubmit={handleSaveCourse} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Judul Materi:</label>
                <input
                  type="text"
                  required
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  placeholder="Contoh: Advanced Cloud Architecture"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Kategori:</label>
                  <select
                    value={newCourseCategory}
                    onChange={(e) => setNewCourseCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="Hard Skills">Hard Skills</option>
                    <option value="Soft Skills">Soft Skills</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Kompetensi:</label>
                  <select
                    value={newCourseCompetency}
                    onChange={(e) => setNewCourseCompetency(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="AI & Big Data">AI & Big Data</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Internet of Things">Internet of Things</option>
                    <option value="Data Analytics">Data Analytics</option>
                    <option value="Time Management">Time Management</option>
                    <option value="Communication Skills">Communication Skills</option>
                    <option value="Lobbying & Negotiation">Lobbying & Negotiation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Durasi (Jam):</label>
                  <input
                    type="number"
                    step={0.5}
                    min={0.5}
                    max={10}
                    value={newCourseDuration}
                    onChange={(e) => setNewCourseDuration(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Tingkat:</label>
                  <select
                    value={newCourseDifficulty}
                    onChange={(e) => setNewCourseDifficulty(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="Pemula">Pemula</option>
                    <option value="Menengah">Menengah</option>
                    <option value="Lanjutan">Lanjutan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Deskripsi Singkat:</label>
                <textarea
                  rows={2}
                  value={newCourseDesc}
                  onChange={(e) => setNewCourseDesc(e.target.value)}
                  placeholder="Ringkasan tujuan dan materi kursus..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-bold px-4 py-2 rounded-lg shadow-xs"
                >
                  Simpan ke Katalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
