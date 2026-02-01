import React, { useEffect } from 'react';
import { X, Calendar, Clock, User, FileText, Activity } from 'lucide-react';
import type { Call } from '../types';

interface CallDetailsModalProps {
  call: Call | null;
  isOpen: boolean;
  onClose: () => void;
}

const CallDetailsModal: React.FC<CallDetailsModalProps> = ({ call, isOpen, onClose }) => {
  // Modal oyna ochiq bo'lganda fonda o'tishni bloklash
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !call) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSentimentStyles = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return { bg: 'bg-emerald-50', text: 'text-emerald-700', label: 'Позитивный' };
      case 'negative': return { bg: 'bg-rose-50', text: 'text-rose-700', label: 'Негативный' };
      default: return { bg: 'bg-slate-50', text: 'text-slate-700', label: 'Нейтральный' };
    }
  };

  const sentimentStyle = getSentimentStyles(call.sentiment);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl ring-1 ring-slate-900/5 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="font-semibold text-slate-900">Детали звонка</h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors сursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          
          {/* Main Info */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                <User size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Клиент</p>
                <h4 className="text-lg font-bold text-slate-900">{call.customer_name}</h4>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${sentimentStyle.bg} ${sentimentStyle.text} border border-transparent`}>
              {sentimentStyle.label}
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Calendar size={14} />
                <span className="text-xs font-medium uppercase">Дата и время</span>
              </div>
              <p className="text-sm font-medium text-slate-900">
                {formatDate(call.date)}
              </p>
            </div>
            
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Clock size={14} />
                <span className="text-xs font-medium uppercase">Длительность</span>
              </div>
              <p className="text-sm font-medium text-slate-900">
                {Math.floor(call.duration / 60)} мин {call.duration % 60} сек
              </p>
            </div>
          </div>

          {/* AI Summary */}
          <div>
            <div className="flex items-center gap-2 text-slate-900 font-medium mb-2">
              <FileText size={18} className="text-indigo-600" />
              <h4>Анализ разговора (AI)</h4>
            </div>
            <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 text-slate-700 text-sm leading-relaxed">
              {call.summary}
            </div>
          </div>

          {/* ID */}
          <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
            <Activity size={12} />
            <span>ID транзакции: {call.id}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CallDetailsModal;