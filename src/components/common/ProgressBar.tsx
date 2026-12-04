import React from 'react';

interface ProgressBarProps {
  percentage: number;
  label?: string;
  sublabel?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'blue' | 'emerald' | 'amber' | 'cyan';
  showPercentageLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage,
  label,
  sublabel,
  size = 'md',
  variant = 'blue',
  showPercentageLabel = true,
}) => {
  const clamped = Math.min(100, Math.max(0, percentage));

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }[size];

  const colorClass = {
    blue: 'bg-[#246BCE]',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    cyan: 'bg-cyan-500',
  }[variant];

  return (
    <div className="w-full">
      {(label || showPercentageLabel) && (
        <div className="flex items-center justify-between text-xs mb-1.5">
          {label && <span className="font-semibold text-[#142B4A]">{label}</span>}
          {showPercentageLabel && (
            <span className="font-mono font-bold text-slate-700">{clamped}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${heightClass} ${colorClass} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <div className="text-[11px] text-slate-500 mt-1">{sublabel}</div>}
    </div>
  );
};
