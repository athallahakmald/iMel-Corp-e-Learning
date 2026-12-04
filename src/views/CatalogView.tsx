import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/learning/CourseCard';
import { Competency, CourseCategory, CourseDifficulty } from '../types';
import {
  Search,
  Filter,
  BookOpen,
  ArrowUpDown,
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  Radio,
  BarChart3,
  Clock,
  MessageSquare,
  Handshake,
} from 'lucide-react';

interface CatalogViewProps {
  onOpenCourse: (courseId: string) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({ onOpenCourse }) => {
  const { courses } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
  const [selectedCompetency, setSelectedCompetency] = useState<'All' | Competency>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | CourseDifficulty>('All');
  const [sortBy, setSortBy] = useState<'title-asc' | 'title-desc' | 'duration-asc' | 'duration-desc'>('title-asc');

  const competenciesList: { name: Competency; category: CourseCategory }[] = [
    { name: 'AI & Big Data', category: 'Hard Skills' },
    { name: 'Cybersecurity', category: 'Hard Skills' },
    { name: 'Internet of Things', category: 'Hard Skills' },
    { name: 'Data Analytics', category: 'Hard Skills' },
    { name: 'Time Management', category: 'Soft Skills' },
    { name: 'Communication Skills', category: 'Soft Skills' },
    { name: 'Lobbying & Negotiation', category: 'Soft Skills' },
  ];

  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
        if (selectedCompetency !== 'All' && c.competency !== selectedCompetency) return false;
        if (selectedDifficulty !== 'All' && c.difficulty !== selectedDifficulty) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = c.title.toLowerCase().includes(q);
          const matchDesc = c.description.toLowerCase().includes(q);
          const matchComp = c.competency.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchComp) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
        if (sortBy === 'title-desc') return b.title.localeCompare(a.title);
        if (sortBy === 'duration-asc') return a.estimatedDurationHours - b.estimatedDurationHours;
        if (sortBy === 'duration-desc') return b.estimatedDurationHours - a.estimatedDurationHours;
        return 0;
      });
  }, [courses, searchQuery, selectedCategory, selectedCompetency, selectedDifficulty, sortBy]);

  return (
    <div className="space-y-6">
      {/* Catalog Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#246BCE] uppercase tracking-wider">
                Kurikulum Korporat Resmi
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {courses.length} Materi Pembelajaran Tersedia
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-[#142B4A] tracking-tight">
              Katalog Pembelajaran iLearn
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Jelajahi materi pelatihan Hard Skills dan Soft Skills terstruktur untuk memperkuat kompetensi Anda.
            </p>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-xs pt-4 border-t border-slate-100">
          {/* Search by Title */}
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul materi, deskripsi, kata kunci..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            />
          </div>

          {/* Category Filter */}
          <div className="sm:col-span-2">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value as any);
                setSelectedCompetency('All');
              }}
              className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            >
              <option value="All">Semua Kategori</option>
              <option value="Hard Skills">Hard Skills</option>
              <option value="Soft Skills">Soft Skills</option>
            </select>
          </div>

          {/* Competency Filter */}
          <div className="sm:col-span-3">
            <select
              value={selectedCompetency}
              onChange={(e) => setSelectedCompetency(e.target.value as any)}
              className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            >
              <option value="All">Semua 7 Kompetensi</option>
              {competenciesList.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.category})
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div className="sm:col-span-1.5">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            >
              <option value="All">Semua Tingkat</option>
              <option value="Pemula">Pemula</option>
              <option value="Menengah">Menengah</option>
              <option value="Lanjutan">Lanjutan</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="sm:col-span-1.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full py-2 px-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
            >
              <option value="title-asc">Judul A - Z</option>
              <option value="title-desc">Judul Z - A</option>
              <option value="duration-asc">Durasi Tercepat</option>
              <option value="duration-desc">Durasi Terlama</option>
            </select>
          </div>
        </div>

        {/* Quick Category Tabs */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto text-xs pb-1">
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedCompetency('All');
            }}
            className={`px-3 py-1 rounded-full font-medium transition-colors shrink-0 ${
              selectedCategory === 'All' && selectedCompetency === 'All'
                ? 'bg-[#142B4A] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Semua ({courses.length})
          </button>
          <button
            onClick={() => {
              setSelectedCategory('Hard Skills');
              setSelectedCompetency('All');
            }}
            className={`px-3 py-1 rounded-full font-medium transition-colors shrink-0 ${
              selectedCategory === 'Hard Skills' && selectedCompetency === 'All'
                ? 'bg-[#246BCE] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Hard Skills ({courses.filter((c) => c.category === 'Hard Skills').length})
          </button>
          <button
            onClick={() => {
              setSelectedCategory('Soft Skills');
              setSelectedCompetency('All');
            }}
            className={`px-3 py-1 rounded-full font-medium transition-colors shrink-0 ${
              selectedCategory === 'Soft Skills' && selectedCompetency === 'All'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Soft Skills ({courses.filter((c) => c.category === 'Soft Skills').length})
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h4 className="font-bold text-slate-700 text-sm">Tidak ada materi yang sesuai</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Coba ubah kata kunci pencarian atau reset filter kategori untuk melihat modul pelatihan lainnya.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} onOpen={onOpenCourse} />
          ))}
        </div>
      )}
    </div>
  );
};
