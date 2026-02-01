import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Phone, 
  Clock, 
  TrendingUp, 
  AlertCircle 
} from 'lucide-react';
import { useCalls, useSummary } from '../hooks/useCalls';
import type { Call } from '../types';

import SummaryCard from '../components/SummaryCard';
import CallsTable from '../components/CallsTable';
import CallsChart from '../components/charts/CallsChart';
import SentimentChart from '../components/charts/SentimentChart';
import CallDetailsModal from '../components/CallDetailsModal';

const Dashboard: React.FC = () => {
  // Status va so'rovlar
  const { data: calls = [], isLoading: isCallsLoading } = useCalls();
  const { data: summary, isLoading: isSummaryLoading } = useSummary();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);

  // Filtrlash mantiqi (mijozlarni qidirish)
  const filteredCalls = useMemo(() => {
    if (!searchQuery) return calls;
    
    const lowerQuery = searchQuery.toLowerCase();
    return calls.filter(call => 
      call.customer_name.toLowerCase().includes(lowerQuery) ||
      call.summary.toLowerCase().includes(lowerQuery)
    );
  }, [calls, searchQuery]);

  // Protsessorlar
  const handleCallClick = (call: Call) => {
    setSelectedCall(call);
  };

  const handleCloseModal = () => {
    setSelectedCall(null);
  };

  // 4. Formatlash muddati  SummaryCard
  const formatAvgDuration = (seconds?: number) => {
    if (!seconds) return '0с';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}м ${secs}с`;
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header & Search */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Аналитика звонков</h1>
          <p className="text-slate-500 mt-1">Обзор эффективности работы call-центра</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:placeholder-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-shadow shadow-sm"
            placeholder="Поиск по клиенту или содержанию..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Всего звонков"
          value={summary?.total_calls ?? 0}
          icon={Phone}
          isLoading={isSummaryLoading}
          trend={{ value: 12, isPositive: true }}
        />
        <SummaryCard
          title="Средняя длительность"
          value={formatAvgDuration(summary?.avg_call_duration)}
          icon={Clock}
          isLoading={isSummaryLoading}
          trend={{ value: 5, isPositive: false }}
        />
        <SummaryCard
          title="Позитивный настрой"
          value={`${summary?.positive_sentiment_percent ?? 0}%`}
          icon={TrendingUp}
          isLoading={isSummaryLoading}
          trend={{ value: 8, isPositive: true }}
        />
        <SummaryCard
          title="Пропущено"
          value={summary?.missed_calls ?? 0}
          icon={AlertCircle}
          isLoading={isSummaryLoading}
          className="border-l-4 border-l-rose-500" 
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CallsChart data={filteredCalls} isLoading={isCallsLoading} />
        </div>
        <div>
          <SentimentChart data={filteredCalls} isLoading={isCallsLoading} />
        </div>
      </div>

      {/* Calls Table Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Журнал последних звонков</h2>
        <CallsTable 
          data={filteredCalls} 
          isLoading={isCallsLoading} 
          onCallClick={handleCallClick}
        />
      </div>

      {/* Modal */}
      <CallDetailsModal 
        call={selectedCall} 
        isOpen={!!selectedCall} 
        onClose={handleCloseModal} 
      />
    </div>
  );
};

export default Dashboard;