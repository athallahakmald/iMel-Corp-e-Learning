import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, IndividualDevelopmentPlan } from '../../types';
import {
  Sparkles,
  Send,
  Bot,
  User,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Save,
  RotateCw,
  Info,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Cpu,
  Layers,
} from 'lucide-react';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  source?: 'gemini_api' | 'local_fallback';
  timestamp: string;
}

export const AILearningAssistantView: React.FC<{ onOpenCourse: (courseId: string) => void }> = ({
  onOpenCourse,
}) => {
  const { currentUser, courses, saveIDP, idpList } = useApp();

  const [activeTab, setActiveTab] = useState<'chat' | 'idp'>('chat');
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: `Halo ${currentUser.name}! Saya adalah **iLearn AI Assistant** untuk iMel Corp. 
Saya siap mendampingi Anda merancang jalur kompetensi menuju visi 2030, merekomendasikan materi terkurasi dari katalog resmi, serta menyusun Individual Development Plan (IDP).

Apa yang ingin Anda eksplorasi hari ini?`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  // IDP State
  const [targetRole, setTargetRole] = useState('Senior Specialist & Team Leader');
  const [selectedCompetencies, setSelectedCompetencies] = useState<string[]>([
    'AI & Big Data',
    'Data Analytics',
    'Communication Skills',
  ]);
  const [generatedIDP, setGeneratedIDP] = useState<IndividualDevelopmentPlan | null>(null);
  const [idpLoading, setIdpLoading] = useState(false);
  const [idpSaved, setIdpSaved] = useState(false);

  // Quick Prompt Prompts
  const quickPrompts = [
    'Kompetensi apa yang perlu saya kembangkan untuk industri 2030?',
    `Materi apa yang paling relevan untuk divisi ${currentUser.division}?`,
    'Saya ingin meningkatkan kemampuan Data Analytics, mulai dari mana?',
    'Bantu saya menyusun rencana pembelajaran bulanan.',
  ];

  // Send Chat message
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          userContext: {
            name: currentUser.name,
            role: currentUser.role,
            division: currentUser.division,
            title: currentUser.jobTitle,
            totalHours: currentUser.totalLearningHours,
            completedCoursesCount: currentUser.completedCourseIds.length,
          },
        }),
      });

      const data = await res.json();
      const botReply: Message = {
        sender: 'assistant',
        text: data.reply || 'Maaf, sistem tidak dapat memproses jawaban saat ini.',
        source: data.source,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (e) {
      // Local fallback in case network call fails
      const fallbackMsg: Message = {
        sender: 'assistant',
        text: `Berdasarkan katalog resmi iLearn dan profil Anda di divisi **${currentUser.division}**, kami merekomendasikan Anda mempelajari *"Generative AI untuk Produktivitas Kerja"* dan *"Data-Driven Decision Making"*. Kedua materi ini telah disesuaikan dengan kerangka kompetensi industri 2030 iMel Corp.`,
        source: 'local_fallback',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Generate IDP via backend AI or fallback
  const handleGenerateIDP = async () => {
    setIdpLoading(true);
    setIdpSaved(false);

    try {
      const res = await fetch('/api/ai/idp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userContext: {
            name: currentUser.name,
            role: currentUser.role,
            division: currentUser.division,
            title: currentUser.jobTitle,
          },
          targetRole,
          focusCompetencies: selectedCompetencies,
        }),
      });

      const data = await res.json();
      if (data.idp) {
        const idpObj: IndividualDevelopmentPlan = {
          id: `idp-${Date.now()}`,
          employeeId: currentUser.id,
          goal: data.idp.goal || `Akselerasi keahlian ${targetRole}`,
          targetCompetencies: data.idp.targetCompetencies || selectedCompetencies,
          recommendedCourses: data.idp.recommendedCourses || [],
          expectedOutcomes: data.idp.expectedOutcomes || [],
          actionPlanSteps: data.idp.actionPlanSteps || [],
          createdAt: new Date().toISOString().split('T')[0],
          status: 'Draft',
        };
        setGeneratedIDP(idpObj);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIdpLoading(false);
    }
  };

  // Save current generated IDP
  const handleSaveCurrentIDP = () => {
    if (generatedIDP) {
      saveIDP(generatedIDP);
      setIdpSaved(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Responsible AI Disclaimer Banner */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#246BCE] shrink-0 mt-0.5" />
        <div className="flex-1">
          <strong className="text-[#142B4A] block mb-0.5">
            Prinsip Tata Kelola & Responsible AI:
          </strong>
          Rekomendasi yang disajikan oleh AI Learning Assistant bersifat saran pertimbangan strategis untuk mendukung pengembangan kompetensi karyawan, bukan keputusan final karir. Seluruh rekomendasi kursus dijamin mengacu pada katalog materi resmi iLearn. Data pribadi sensitif dilindungi dan tidak dibagikan kepada publik.
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
            activeTab === 'chat'
              ? 'bg-[#142B4A] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>AI Learning Advisor & Q&A</span>
        </button>
        <button
          onClick={() => setActiveTab('idp')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
            activeTab === 'idp'
              ? 'bg-[#142B4A] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4 text-cyan-400" />
          <span>Generator Individual Development Plan (IDP)</span>
        </button>
      </div>

      {/* CHAT TAB */}
      {activeTab === 'chat' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[650px]">
          {/* Chat Header */}
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#142B4A] to-[#246BCE] flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-cyan-300" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#142B4A]">
                  iLearn Assistant • Personal Competency Coach
                </h3>
                <p className="text-[10px] text-slate-500">
                  Grounded on iLearn Catalog & iMel Corp. 2030 Competency Framework
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-0.5 rounded-full font-semibold">
              Gemini 3.8 Flash Engine
            </span>
          </div>

          {/* Quick Questions pills */}
          <div className="p-3 bg-slate-50/50 border-b border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[11px] font-bold text-slate-400 shrink-0 uppercase tracking-wider">
              Pertanyaan Cepat:
            </span>
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(qp)}
                className="shrink-0 bg-white hover:bg-blue-50 text-slate-700 hover:text-[#246BCE] px-3 py-1 rounded-full border border-slate-200 transition-colors text-[11px] font-medium"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Message List */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
            {messages.map((msg, i) => {
              const isBot = msg.sender === 'assistant';
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {isBot && (
                    <div className="w-7 h-7 rounded-full bg-[#142B4A] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                    </div>
                  )}

                  <div
                    className={`max-w-2xl rounded-2xl p-4 leading-relaxed ${
                      isBot
                        ? 'bg-slate-50 border border-slate-200 text-slate-800 shadow-xs'
                        : 'bg-[#246BCE] text-white shadow-xs'
                    }`}
                  >
                    <div className="whitespace-pre-line text-xs sm:text-[13px]">{msg.text}</div>
                    <div
                      className={`text-[10px] mt-2 flex items-center justify-between gap-3 ${
                        isBot ? 'text-slate-400' : 'text-blue-100'
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      {isBot && msg.source && (
                        <span className="italic text-[9px]">
                          {msg.source === 'gemini_api'
                            ? 'Respon Google Gemini API'
                            : 'Katalog Grounded Fallback'}
                        </span>
                      )}
                    </div>
                  </div>

                  {!isBot && (
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.name}
                      className="w-7 h-7 rounded-full object-cover shrink-0 border border-slate-200"
                    />
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#142B4A] text-white flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                </div>
                <div className="bg-slate-100 text-slate-600 px-4 py-2.5 rounded-2xl text-xs animate-pulse">
                  AI sedang merumuskan rekomendasi kurikulum yang relevan...
                </div>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Tanyakan rekomendasi materi, jalur karir 2030, atau rencana pembelajaran..."
                className="flex-1 text-xs py-2.5 px-4 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-[#246BCE] bg-slate-50 focus:bg-white"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || loading}
                className="bg-[#246BCE] hover:bg-[#1a55a8] text-white font-semibold px-4 py-2.5 rounded-xl disabled:opacity-50 transition-colors flex items-center gap-1.5 text-xs shadow-xs"
              >
                <span>Kirim</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* IDP GENERATOR TAB */}
      {activeTab === 'idp' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="font-bold text-base text-[#142B4A] mb-1">
              Penyusunan Rencana Pengembangan Individu (IDP)
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Sesuaikan target aspirasi karir dan kompetensi fokus. AI akan menyusun rencana pembelajaran 3–6 bulan terstruktur yang dapat ditinjau dan disimpan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-5">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Target Peran / Aspirasi Karir:
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="Contoh: Lead Digital Strategist, Data Team Lead"
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#246BCE] bg-white text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Divisi & Posisi Saat Ini:
                </label>
                <div className="p-2.5 rounded-lg bg-slate-100 text-slate-700 font-medium border border-slate-200">
                  {currentUser.jobTitle} — {currentUser.division}
                </div>
              </div>
            </div>

            {/* Competency checkboxes */}
            <div className="mb-6">
              <label className="font-bold text-slate-700 block text-xs mb-2">
                Pilih Fokus Kompetensi (Hard & Soft Skills 2030):
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  'AI & Big Data',
                  'Cybersecurity',
                  'Internet of Things',
                  'Data Analytics',
                  'Time Management',
                  'Communication Skills',
                  'Lobbying & Negotiation',
                ].map((comp) => {
                  const isSelected = selectedCompetencies.includes(comp);
                  return (
                    <button
                      key={comp}
                      type="button"
                      onClick={() => {
                        setSelectedCompetencies((prev) =>
                          isSelected ? prev.filter((c) => c !== comp) : [...prev, comp]
                        );
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#246BCE] text-white border-[#246BCE]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{comp}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleGenerateIDP}
              disabled={idpLoading}
              className="flex items-center gap-2 bg-gradient-to-r from-[#142B4A] to-[#246BCE] text-white font-bold px-5 py-2.5 rounded-xl shadow-md shadow-blue-900/10 hover:opacity-95 transition-all text-xs disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>{idpLoading ? 'Menyusun IDP dengan AI...' : 'Susun IDP dengan AI'}</span>
            </button>
          </div>

          {/* Generated IDP Card */}
          {generatedIDP && (
            <div className="bg-white rounded-2xl border border-cyan-200 shadow-md p-6 space-y-5 animate-in fade-in duration-200">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-100 text-cyan-900 uppercase tracking-wider">
                    Draf Rencana Pengembangan Individu (IDP)
                  </span>
                  <h3 className="font-bold text-lg text-[#142B4A] mt-1">
                    {generatedIDP.goal}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Disusun untuk: <strong>{currentUser.name}</strong> • Status: {generatedIDP.status}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveCurrentIDP}
                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-2 rounded-lg text-xs shadow-xs transition-colors"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{idpSaved ? 'Tersimpan di Profil' : 'Simpan IDP'}</span>
                  </button>
                </div>
              </div>

              {/* Recommended Courses Table */}
              <div>
                <h4 className="font-bold text-xs text-[#142B4A] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#246BCE]" />
                  Materi Terkurasi dari Katalog iLearn ({generatedIDP.recommendedCourses.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {generatedIDP.recommendedCourses.map((rc, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 mb-1">
                          <span className="text-[#246BCE] font-bold">{rc.competency}</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200">
                            {rc.timelineWeek}
                          </span>
                        </div>
                        <h5 className="font-bold text-[#142B4A] text-xs mb-1">{rc.title}</h5>
                        <p className="text-slate-600 text-[11px] leading-relaxed">{rc.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expected Outcomes & Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
                  <h5 className="font-bold text-emerald-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Target Hasil Terukur (Expected Outcomes)
                  </h5>
                  <ul className="space-y-1.5 text-slate-700 text-[11px]">
                    {generatedIDP.expectedOutcomes.map((out, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4">
                  <h5 className="font-bold text-blue-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#246BCE]" />
                    Langkah Aksi Mingguan (Action Plan)
                  </h5>
                  <ul className="space-y-1.5 text-slate-700 text-[11px]">
                    {generatedIDP.actionPlanSteps.map((stp, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#246BCE] font-bold">•</span>
                        <span>{stp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
