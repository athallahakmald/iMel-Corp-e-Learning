import React from 'react';
import { Course } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  Clock,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Play,
  RotateCw,
  Award,
  Layers,
  ChevronRight,
} from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onOpen: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onOpen }) => {
  const { currentUser, activeCourseId } = useApp();

  const isCompleted = currentUser.completedCourseIds.includes(course.id);
  const isInProgress = currentUser.inProgressCourseIds.includes(course.id);
  const isCurrentlyActive = activeCourseId === course.id;

  const difficultyColor = {
    Pemula: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Menengah: 'bg-blue-50 text-blue-700 border-blue-200',
    Lanjutan: 'bg-purple-50 text-purple-700 border-purple-200',
  }[course.difficulty];

  const categoryBadge = {
    'Hard Skills': 'bg-slate-100 text-[#142B4A] border-slate-200',
    'Soft Skills': 'bg-amber-50 text-amber-800 border-amber-200',
  }[course.category];

  return (
    <div
      onClick={() => onOpen(course.id)}
      className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-[#246BCE]/40 transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
    >
      {/* Top badges */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${categoryBadge}`}>
            {course.category}
          </span>
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${difficultyColor}`}>
              {course.difficulty}
            </span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Selesai
              </span>
            )}
            {isCurrentlyActive && (
              <span className="flex items-center gap-1 text-[10px] font-bold bg-blue-50 text-[#246BCE] border border-blue-200 px-2 py-0.5 rounded animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-[#246BCE]"></span>
                Aktif
              </span>
            )}
          </div>
        </div>

        {/* Competency */}
        <div className="text-[11px] font-bold text-[#246BCE] uppercase tracking-wider mb-1 flex items-center gap-1">
          <span>{course.competency}</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-sm text-[#142B4A] group-hover:text-[#246BCE] transition-colors leading-snug line-clamp-2 mb-2">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
          {course.description}
        </p>
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{course.estimatedDurationHours} jam</span>
          </div>
          <div className="flex items-center gap-1 font-medium">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <span>{course.modules.length} modul</span>
          </div>
        </div>

        <div className="flex items-center gap-1 font-semibold text-xs text-[#246BCE] group-hover:translate-x-0.5 transition-transform">
          <span>{isCompleted ? 'Tinjau' : isInProgress ? 'Lanjutkan' : 'Mulai'}</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
