import React, { useState, useEffect } from 'react';
import { Course, CourseModule } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  X,
  Clock,
  CheckCircle2,
  Play,
  Pause,
  Award,
  ChevronRight,
  BookOpen,
  HelpCircle,
  FileText,
  Lightbulb,
  Check,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

interface CoursePlayerModalProps {
  courseId: string;
  onClose: () => void;
}

export const CoursePlayerModal: React.FC<CoursePlayerModalProps> = ({ courseId, onClose }) => {
  const {
    courses,
    currentUser,
    startCourseSession,
    completeCourseSession,
    pauseOrStopCurrentSession,
    activeCourseId,
    activeSessionDuration,
  } = useApp();

  const course = courses.find((c) => c.id === courseId);
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  const [practicalAnswer, setPracticalAnswer] = useState('');
  const [practicalSubmitted, setPracticalSubmitted] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!course) return null;

  const isCompleted = currentUser.completedCourseIds.includes(course.id);
  const isInProgress = currentUser.inProgressCourseIds.includes(course.id);
  const isSessionActive = activeCourseId === course.id;

  const currentModule = course.modules[selectedModuleIndex] || course.modules[0];

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStartOrResume = () => {
    startCourseSession(course.id);
  };

  const handlePause = () => {
    pauseOrStopCurrentSession();
  };

  const handleCompleteCourse = () => {
    completeCourseSession(course.id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-[#142B4A] text-white p-5 flex items-start justify-between gap-4 border-b border-blue-900">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#246BCE] text-white uppercase tracking-wider">
                {course.category}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 uppercase tracking-wider">
                {course.competency}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Tingkat: {course.difficulty}
              </span>
              {isCompleted && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Materi Telah Tuntas
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold text-white tracking-tight leading-snug">
              {course.title}
            </h2>
            <p className="text-xs text-slate-300 mt-1 line-clamp-1 max-w-3xl">
              {course.description}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Session Control Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-600 font-medium">
              <Clock className="w-4 h-4 text-[#246BCE]" />
              <span>Estimasi Durasi: <strong>{course.estimatedDurationHours} Jam</strong></span>
            </div>
            <div className="text-slate-300">|</div>
            <div className="flex items-center gap-1.5 text-slate-600 font-medium">
              <BookOpen className="w-4 h-4 text-cyan-600" />
              <span>Format: <strong>{course.format}</strong></span>
            </div>

            {isSessionActive && (
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-semibold">Sesi Sedang Berjalan:</span>
                <span className="font-mono font-bold text-emerald-700">{formatTimer(activeSessionDuration)}</span>
              </div>
            )}
          </div>

          {/* Interactive Learning Actions */}
          <div className="flex items-center gap-2">
            {!isSessionActive ? (
              <button
                onClick={handleStartOrResume}
                className="flex items-center gap-1.5 bg-[#246BCE] hover:bg-[#1b55a8] text-white font-semibold px-4 py-1.5 rounded-lg shadow-xs transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isInProgress ? 'Lanjutkan Sesi Belajar' : 'Mulai Belajar'}</span>
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-3 py-1.5 rounded-lg shadow-xs transition-colors"
              >
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Jeda Sesi</span>
              </button>
            )}

            {!isCompleted ? (
              <button
                onClick={handleCompleteCourse}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-1.5 rounded-lg shadow-xs transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Tandai Selesai & Klaim Jam</span>
              </button>
            ) : (
              <div className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-100/60 px-3 py-1.5 rounded-lg border border-emerald-200">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Selesai</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Body: Two columns layout */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
          {/* Left Column: Modules List & Learning Objectives */}
          <div className="md:col-span-4 border-r border-slate-200 bg-slate-50/70 p-4 overflow-y-auto space-y-4">
            {/* Objectives */}
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
              <h4 className="text-xs font-bold text-[#142B4A] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                Tujuan Pembelajaran
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-600">
                {course.learningObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#246BCE] font-bold">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modules Sequence */}
            <div>
              <div className="text-xs font-bold text-[#142B4A] uppercase tracking-wider mb-2 px-1">
                Daftar Modul Pembelajaran ({course.modules.length})
              </div>
              <div className="space-y-1.5">
                {course.modules.map((mod, idx) => {
                  const isCurrent = idx === selectedModuleIndex;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => {
                        setSelectedModuleIndex(idx);
                        setPracticalSubmitted(false);
                        setQuizSubmitted(false);
                        setSelectedQuizOption(null);
                      }}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${
                        isCurrent
                          ? 'bg-blue-50/80 border-[#246BCE] text-[#142B4A] font-semibold shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                          isCurrent ? 'bg-[#246BCE] text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-medium">{mod.title}</div>
                        <div className="text-[10px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <span>{mod.durationMinutes} menit</span>
                          <span>•</span>
                          <span className="capitalize">{mod.contentType}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Completion Criteria Info */}
            <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-[11px] text-slate-600 leading-relaxed">
              <strong className="text-[#142B4A] block mb-0.5">Kriteria Kelulusan:</strong>
              {course.completionCriteria}
            </div>
          </div>

          {/* Right Column: Module Interactive Content View */}
          <div className="md:col-span-8 p-6 overflow-y-auto bg-white flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
                <div>
                  <div className="text-[11px] font-bold text-[#246BCE] uppercase tracking-wider">
                    Modul {selectedModuleIndex + 1} dari {course.modules.length}
                  </div>
                  <h3 className="text-base font-bold text-[#142B4A] mt-0.5">
                    {currentModule.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                  {currentModule.durationMinutes} Menit
                </span>
              </div>

              {/* Text Lesson Content */}
              <div className="prose prose-sm max-w-none text-slate-700 text-xs sm:text-sm leading-relaxed mb-6">
                <p>{currentModule.content}</p>
              </div>

              {/* Key Takeaways */}
              {currentModule.keyPoints && currentModule.keyPoints.length > 0 && (
                <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-4 mb-6">
                  <h5 className="font-bold text-xs text-amber-900 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    Poin Kunci & Implementasi
                  </h5>
                  <ul className="space-y-1.5 text-xs text-amber-950">
                    {currentModule.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Practical Task Section */}
              {currentModule.practicalTask && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-[#246BCE]" />
                    <h5 className="font-bold text-xs text-[#142B4A] uppercase tracking-wider">
                      Latihan Praktik Terapan
                    </h5>
                  </div>
                  <p className="text-xs text-slate-700 mb-3 font-medium">
                    {currentModule.practicalTask.taskPrompt}
                  </p>

                  <textarea
                    rows={3}
                    value={practicalAnswer}
                    onChange={(e) => setPracticalAnswer(e.target.value)}
                    placeholder="Tuliskan respon atau rencana aplikasi Anda di sini..."
                    className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-white"
                  />

                  <div className="flex items-center justify-between mt-2.5">
                    <button
                      onClick={() => setPracticalSubmitted(true)}
                      disabled={!practicalAnswer.trim()}
                      className="text-xs bg-[#246BCE] hover:bg-[#1a55a8] text-white font-semibold px-3 py-1.5 rounded-lg disabled:opacity-50 transition-colors"
                    >
                      Kirim Jawaban & Lihat Model Rekomendasi
                    </button>
                    {practicalSubmitted && (
                      <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Terkirim
                      </span>
                    )}
                  </div>

                  {practicalSubmitted && (
                    <div className="mt-3.5 pt-3 border-t border-slate-200 text-xs bg-emerald-50/70 p-3 rounded-lg text-emerald-900 border border-emerald-200/80">
                      <strong>Model Jawaban Referensi:</strong>
                      <p className="mt-1 text-slate-700">
                        {currentModule.practicalTask.sampleAnswer}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Quiz Section */}
              {currentModule.quizQuestion && (
                <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle className="w-4 h-4 text-[#246BCE]" />
                    <h5 className="font-bold text-xs text-[#142B4A] uppercase tracking-wider">
                      Kuis Pemahaman Modul
                    </h5>
                  </div>
                  <p className="text-xs font-semibold text-[#142B4A] mb-3">
                    {currentModule.quizQuestion.question}
                  </p>

                  <div className="space-y-2 mb-3">
                    {currentModule.quizQuestion.options.map((opt, optIdx) => {
                      const isSelected = selectedQuizOption === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => {
                            if (!quizSubmitted) setSelectedQuizOption(optIdx);
                          }}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between ${
                            isSelected
                              ? 'bg-blue-100/70 border-[#246BCE] text-[#142B4A] font-medium'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          {isSelected && <Check className="w-4 h-4 text-[#246BCE]" />}
                        </button>
                      );
                    })}
                  </div>

                  {!quizSubmitted ? (
                    <button
                      onClick={() => setQuizSubmitted(true)}
                      disabled={selectedQuizOption === null}
                      className="text-xs bg-[#246BCE] hover:bg-[#1a55a8] text-white font-semibold px-4 py-1.5 rounded-lg disabled:opacity-50 transition-colors"
                    >
                      Periksa Jawaban Kuis
                    </button>
                  ) : (
                    <div
                      className={`p-3 rounded-lg text-xs leading-relaxed border ${
                        selectedQuizOption === currentModule.quizQuestion.correctIndex
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border-amber-200'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5 mb-1">
                        {selectedQuizOption === currentModule.quizQuestion.correctIndex ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Jawaban Benar! Skor 100%</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-amber-600" />
                            <span>Jawaban Belum Tepat</span>
                          </>
                        )}
                      </div>
                      <p className="text-slate-700">{currentModule.quizQuestion.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Module Bottom Navigation Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
              <button
                disabled={selectedModuleIndex === 0}
                onClick={() => {
                  setSelectedModuleIndex((p) => Math.max(0, p - 1));
                  setPracticalSubmitted(false);
                  setQuizSubmitted(false);
                  setSelectedQuizOption(null);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors"
              >
                ← Modul Sebelumnya
              </button>

              <div className="flex items-center gap-2">
                {selectedModuleIndex < course.modules.length - 1 ? (
                  <button
                    onClick={() => {
                      setSelectedModuleIndex((p) => p + 1);
                      setPracticalSubmitted(false);
                      setQuizSubmitted(false);
                      setSelectedQuizOption(null);
                    }}
                    className="flex items-center gap-1.5 bg-[#246BCE] hover:bg-[#1b55a8] text-white font-semibold px-4 py-1.5 rounded-lg shadow-xs transition-colors"
                  >
                    <span>Modul Berikutnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleCompleteCourse}
                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-1.5 rounded-lg shadow-xs transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Selesaikan Kursus Ini</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
