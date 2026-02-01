import React, { useMemo } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import type { Call, Sentiment } from '../../types';

interface SentimentChartProps {
  data: Call[];
  isLoading: boolean;
}

const COLORS = {
  positive: '#10b981',
  neutral: '#94a3b8',  
  negative: '#f43f5e', 
};

const LABELS = {
  positive: 'Позитив',
  neutral: 'Нейтрально',
  negative: 'Негатив',
};

const SentimentChart: React.FC<SentimentChartProps> = ({ data, isLoading }) => {
  const chartData = useMemo(() => {
    if (!data.length) return [];

    const counts: Record<Sentiment, number> = {
      positive: 0,
      neutral: 0,
      negative: 0,
    };

    data.forEach(call => {
      if (counts[call.sentiment] !== undefined) {
        counts[call.sentiment]++;
      }
    });

    return Object.entries(counts).map(([key, value]) => ({
      name: LABELS[key as Sentiment],
      value,
      key: key as Sentiment,
    })).filter(item => item.value > 0);
  }, [data]);

  if (isLoading) {
    return (
      <div className="h-[300px] w-full bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-center justify-center">
        <div className="w-full h-full bg-slate-50 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h3 className="text-lg font-bold text-slate-900 mb-6">Настроение клиентов</h3>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry) => (
                <Cell key={`cell-${entry.key}`} fill={COLORS[entry.key]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                borderRadius: '8px', 
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
              }}
              itemStyle={{ color: '#1e293b' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              formatter={(value) => <span className="text-slate-600 font-medium ml-1">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentChart;