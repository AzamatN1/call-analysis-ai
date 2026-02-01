import React from 'react';
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  isLoading?: boolean;
  isError?: boolean;
  className?: string; 
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  isLoading,
  isError,
  className = '',
}) => {
  // Yuklanish holati (Skeleton)
  if (isLoading) {
    return (
      <div className={`p-6 bg-white rounded-xl border border-slate-200 shadow-sm animate-pulse ${className}`}>
        <div className="flex justify-between items-start">
          <div className="space-y-3 w-full">
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
          </div>
          <div className="h-10 w-10 bg-slate-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`p-6 bg-red-50 rounded-xl border border-red-100 shadow-sm ${className}`}>
        <div className="flex items-center gap-3 text-red-600">
          <Icon className="h-5 w-5" />
          <span className="font-medium text-sm">Ошибка загрузки данных</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 tracking-tight">
            {value}
          </h3>
          
          {/* Блок тренда (опционально) */}
          {trend && (
            <div className={`flex items-center mt-2 text-xs font-medium ${
              trend.isPositive ? 'text-emerald-600' : 'text-red-600'
            }`}>
              {trend.isPositive ? (
                <ArrowUpRight className="w-3 h-3 mr-1" />
              ) : (
                <ArrowDownRight className="w-3 h-3 mr-1" />
              )}
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-slate-400 ml-1 font-normal">с прошлого месяца</span>
            </div>
          )}
        </div>

        <div className="p-3 bg-indigo-50 rounded-lg">
          <Icon className="w-5 h-5 text-indigo-600" />
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;