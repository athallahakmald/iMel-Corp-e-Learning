import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive?: boolean;
    label?: string;
  };
  accentColor?: 'blue' | 'cyan' | 'emerald' | 'amber' | 'purple' | 'navy';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'blue',
}) => {
  const colorStyles = {
    blue: {
      bg: 'bg-blue-50/70',
      iconText: 'text-[#246BCE]',
      border: 'border-blue-100',
    },
    cyan: {
      bg: 'bg-cyan-50/70',
      iconText: 'text-cyan-600',
      border: 'border-cyan-100',
    },
    emerald: {
      bg: 'bg-emerald-50/70',
      iconText: 'text-emerald-600',
      border: 'border-emerald-100',
    },
    amber: {
      bg: 'bg-amber-50/70',
      iconText: 'text-amber-600',
      border: 'border-amber-100',
    },
    purple: {
      bg: 'bg-purple-50/70',
      iconText: 'text-purple-600',
      border: 'border-purple-100',
    },
    navy: {
      bg: 'bg-slate-100',
      iconText: 'text-[#142B4A]',
      border: 'border-slate-200',
    },
  }[accentColor];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl ${colorStyles.bg} ${colorStyles.border} border`}>
          <Icon className={`w-5 h-5 ${colorStyles.iconText}`} />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-2xl font-extrabold text-[#142B4A] tracking-tight">{value}</span>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        {subtitle && <span>{subtitle}</span>}
        {trend && (
          <span
            className={`font-semibold flex items-center gap-1 ${
              trend.isPositive ? 'text-emerald-600' : 'text-slate-600'
            }`}
          >
            {trend.isPositive ? '↑' : ''} {trend.value}{' '}
            {trend.label && <span className="font-normal text-slate-400">{trend.label}</span>}
          </span>
        )}
      </div>
    </div>
  );
};
