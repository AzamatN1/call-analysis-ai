import React, { useState, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import type { Call } from '../../types';

interface CallsChartProps {
  data: Call[];
  isLoading: boolean;
}

type TimeRange = 'day' | 'week' | 'month' | 'year';

const CallsChart: React.FC<CallsChartProps> = ({ data, isLoading }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>('week');

  // Tanlangan davr asosida ma'lumotlarni yig'ish
  const chartData = useMemo(() => {
    if (!data.length) return [];

    // Biz "joriy" sanani ma'lumotlar to'plamidagi oxirgi sana sifatida belgilaymiz (soxta ma'lumotlar bilan to'g'ri ishlash uchun))
    // Haqiqiy loyihada bu newDate() bo'ladi
    const timestamps = data.map(c => new Date(c.date).getTime());
    const maxTime = Math.max(...timestamps);
    const endDate = new Date(maxTime);
    
    // Davrning boshlanish sanasini hisoblang
    const startDate = new Date(endDate);
    switch (timeRange) {
      case 'day':
        startDate.setHours(startDate.getHours() - 24);
        break;
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'year':
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
    }

    // Ma'lumotlarni filtrlash va guruhlash
    const groupedData: Record<string, { count: number; sortTime: number }> = {};

    data.forEach(call => {
      const callDate = new Date(call.date);
      if (callDate < startDate || callDate > endDate) return;

      let key = '';
      let sortTime = 0;

      // Turli davrlar uchun turli guruhlar
      if (timeRange === 'day') {
        key = callDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        const d = new Date(callDate);
        d.setMinutes(0, 0, 0);
        sortTime = d.getTime();
      } else if (timeRange === 'year') {
        // Oy bo'yicha guruhlangan: "23 oktyabr"
        key = callDate.toLocaleDateString('ru-RU', { month: 'short', year: '2-digit' });
        const d = new Date(callDate);
        d.setDate(1); // Saralash uchun oyning birinchi kuni
        sortTime = d.getTime();
      } else {
        // Kunlar bo'yicha guruhlash: "25.10" (hafta va oy uchun)
        key = callDate.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
        const d = new Date(callDate);
        d.setHours(0, 0, 0, 0);
        sortTime = d.getTime();
      }

      if (!groupedData[key]) {
        groupedData[key] = { count: 0, sortTime };
      }
      groupedData[key].count += 1;
    });

    //  Massivga aylantiring va xronologik tartibda tartiblang
    return Object.entries(groupedData)
      .map(([date, info]) => ({ date, count: info.count, sortTime: info.sortTime }))
      .sort((a, b) => a.sortTime - b.sortTime);

  }, [data, timeRange]);

  const ranges: { key: TimeRange; label: string }[] = [
    { key: 'day', label: 'День' },
    { key: 'week', label: 'Неделя' },
    { key: 'month', label: 'Месяц' },
    { key: 'year', label: 'Год' },
  ];

  if (isLoading) {
    return (
      <div className="h-[360px] w-full bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-center justify-center">
        <div className="w-full h-full bg-slate-50 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      {/* Header filtr tugmalari */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-bold text-slate-900">Динамика звонков</h3>
        
        <div className="flex bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {ranges.map((range) => (
            <button
              key={range.key}
              onClick={() => setTimeRange(range.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                timeRange === range.key
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
                minTickGap={30} // Belgilar bir-birining ustiga tushmasligi uchun
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                allowDecimals={false} // Qo'ng'iroqlar soni uchun faqat butun sonlar
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                }}
                labelStyle={{ color: '#64748b', marginBottom: '4px' }}
                formatter={(value: number) => [`${value} звонков`, 'Количество']}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#6366f1" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorCount)" 
                name="Звонки"
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            Нет данных за выбранный период
          </div>
        )}
      </div>
    </div>
  );
};

export default CallsChart;