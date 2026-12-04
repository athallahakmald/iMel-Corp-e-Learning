import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Info, RotateCcw, ChevronDown, Check } from 'lucide-react';
import { UserRole } from '../../types';

export const DemoBanner: React.FC = () => {
  const { currentUser, employees, setCurrentUserById, resetAllData } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const demoPersonas = [
    { id: 'EMP-001', name: 'Alex Pratama', role: 'Employee', division: 'Marketing', desc: 'Target in-progress, sedang belajar AI' },
    { id: 'EMP-002', name: 'Sarah Wijaya', role: 'Employee', division: 'Human Resources', desc: 'Top employee, target 100% tuntas' },
    { id: 'EMP-003', name: 'Daniel Putra', role: 'Manager', division: 'Technology', desc: 'Monitoring tim IT & evaluasi gap' },
    { id: 'EMP-004', name: 'Nadia Permata', role: 'Manager', division: 'Finance', desc: 'Monitoring tim Finance & target bulanan' },
    { id: 'EMP-005', name: 'Maya Anggraini', role: 'HR Admin', division: 'Human Resources', desc: 'Kelola kurikulum, target & 32 karyawan' },
    { id: 'EMP-006', name: 'Adrian Mahendra', role: 'CEO', division: 'Management', desc: 'Dashboard eksekutif & tren makro 2030' },
  ];

  return (
    <div className="bg-[#142B4A] text-white border-b border-[#246BCE]/30 text-xs px-4 py-2 flex flex-wrap items-center justify-between gap-3 shadow-sm z-30 relative">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="bg-[#246BCE] text-white px-2 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase">
          Demo Environment
        </span>
        <span className="text-slate-200">
          Mode Prototipe iLearn • Masuk sebagai: <strong className="text-cyan-300 font-semibold">{currentUser.name}</strong> ({currentUser.jobTitle} — {currentUser.division})
        </span>
        <button
          onClick={() => setShowDisclaimer(!showDisclaimer)}
          className="text-slate-300 hover:text-white underline inline-flex items-center gap-1 ml-1"
          title="Lihat info simulasi"
        >
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          Keterangan Simulasi
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* Quick Role Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-[#1e3a63] hover:bg-[#254677] text-white px-2.5 py-1.5 rounded-md text-xs font-medium border border-blue-400/30 transition-colors shadow-sm"
          >
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ganti Akun Demo ({currentUser.role.toUpperCase()})</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-80 bg-white text-[#172B4D] rounded-lg shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Pilih Role & Persona Evaluasi
              </div>
              <div className="max-h-72 overflow-y-auto">
                {demoPersonas.map((p) => {
                  const isSelected = p.id === currentUser.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setCurrentUserById(p.id);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-start gap-2.5 hover:bg-slate-50 transition-colors ${
                        isSelected ? 'bg-blue-50/70 border-l-4 border-[#246BCE]' : ''
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-semibold text-xs text-[#142B4A] truncate">{p.name}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded font-medium ${
                              p.role === 'CEO'
                                ? 'bg-purple-100 text-purple-700'
                                : p.role === 'HR Admin'
                                ? 'bg-rose-100 text-rose-700'
                                : p.role === 'Manager'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {p.role}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{p.division}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{p.desc}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#246BCE] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Reset Data Button */}
        <button
          onClick={() => {
            if (confirm('Reset seluruh data pembelajaran ke kondisi mock default awal?')) {
              resetAllData();
            }
          }}
          className="flex items-center gap-1.5 bg-slate-800/80 hover:bg-rose-900/60 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-md text-xs transition-colors border border-slate-700"
          title="Reset data ke mock default"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Data</span>
        </button>
      </div>

      {showDisclaimer && (
        <div className="w-full mt-2 bg-[#0c1c30] p-3 rounded-md border border-cyan-500/30 text-slate-300 text-[11px] flex items-start gap-2.5 leading-relaxed">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <strong className="text-cyan-300">Catatan Validitas & Kepatuhan Prototipe:</strong> Seluruh data 32 karyawan, jam belajar, dan status sesi merupakan data simulasi konsisten yang terhubung ke satu sumber data utama (Single Source of Truth). Fitur live monitoring mensimulasikan pencatatan aktivitas real-time portal tanpa melakukan pemantauan invasif terhadap perangkat pribadi karyawan. Fitur AI Assistant terintegrasi dengan Google Gemini API dan dilengkapi fallback cerdas tergrounding katalog resmi iMel Corp.
          </div>
          <button
            onClick={() => setShowDisclaimer(false)}
            className="text-slate-400 hover:text-white text-xs px-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
