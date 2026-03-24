
import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Brush, ReferenceLine
} from 'recharts';
import { Activity, Clock, Filter, Maximize2, RefreshCw, ZoomIn, Search } from 'lucide-react';
import { Language, Currency, GoldMarketData } from '../types';

interface RealTimeKaratChartProps {
  language: Language;
  marketData: GoldMarketData;
  currency: Currency;
}

const CustomTooltip = ({ active, payload, label, language, currency }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950/90 border border-amber-500/30 p-4 rounded-2xl shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-200 z-50">
        <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
          <Clock size={14} className="text-amber-500" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">{label}</span>
        </div>
        <div className="space-y-2">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{entry.name}</span>
              </div>
              <span className="text-xs font-bold text-white">
                {entry.value.toFixed(2)} <span className="text-[8px] text-slate-500 ml-0.5">{currency}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const RealTimeKaratChart: React.FC<RealTimeKaratChartProps> = ({ language, marketData, currency }) => {
  const [selectedKarats, setSelectedKarats] = useState<string[]>(['24K', '22K', '18K']);
  const [isLive, setIsLive] = useState(true);
  const [zoomEnabled, setZoomEnabled] = useState(false);
  
  const karats = [
    { id: '24K', key: 'gold24K', color: '#D4AF37' },
    { id: '22K', key: 'gold22K', color: '#C5A028' },
    { id: '21K', key: 'gold21K', color: '#B69119' },
    { id: '18K', key: 'gold18K', color: '#A7820A' },
    { id: '14K', key: 'gold14K', color: '#987300' }
  ];

  const toggleKarat = (id: string) => {
    setSelectedKarats(prev => 
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    );
  };

  // Prepare data for the multi-line chart
  const chartData = useMemo(() => {
    const baseHistory = marketData.gold24K.history;
    
    return baseHistory.map((point, index) => {
      const dataPoint: any = { time: point.time };
      karats.forEach(k => {
        const history = (marketData as any)[k.key].history;
        if (history && history[index]) {
          dataPoint[k.id] = history[index].price;
        }
      });
      return dataPoint;
    });
  }, [marketData]);

  const t = {
    title: language === 'ar' ? 'تحليل العيارات المباشر' : 'Live Karat Analysis',
    subtitle: language === 'ar' ? 'مقارنة الأسعار اللحظية لجميع العيارات' : 'Real-time price comparison for all karats',
    live: language === 'ar' ? 'مباشر' : 'LIVE',
    update: language === 'ar' ? 'تحديث تلقائي' : 'Auto-updating',
    select: language === 'ar' ? 'اختر العيارات' : 'Select Karats',
    zoom: language === 'ar' ? 'تفعيل التكبير' : 'Enable Zoom'
  };

  return (
    <div className="glass-card rounded-[2rem] p-8 shadow-2xl border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Activity size={120} className="text-amber-500" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="font-bold text-2xl text-white serif tracking-tight">{t.title}</h3>
            {isLive && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-500/20 border border-rose-500/30 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[8px] font-black text-rose-500 tracking-tighter">{t.live}</span>
              </div>
            )}
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {karats.map(k => (
            <button
              key={k.id}
              onClick={() => toggleKarat(k.id)}
              className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all border ${
                selectedKarats.includes(k.id)
                  ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-lg shadow-amber-500/5'
                  : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: k.color }} />
                {k.id}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="h-[450px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.2} />
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              reversed={language === 'ar'}
              tick={{ fill: '#64748b', fontWeight: 'bold' }}
              padding={{ left: 20, right: 20 }}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              domain={['auto', 'auto']}
              orientation={language === 'ar' ? 'right' : 'left'}
              tick={{ fill: '#64748b', fontWeight: 'bold' }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
              content={<CustomTooltip language={language} currency={currency} />}
              cursor={{ stroke: '#D4AF37', strokeWidth: 1, strokeDasharray: '5 5' }}
            />
            <Legend 
              verticalAlign="top" 
              align="right" 
              height={36}
              iconType="circle"
              formatter={(value) => <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{value}</span>}
            />
            {karats.map(k => selectedKarats.includes(k.id) && (
              <Line 
                key={k.id}
                type="monotone" 
                dataKey={k.id} 
                stroke={k.color} 
                strokeWidth={3}
                dot={{ r: 0 }}
                activeDot={{ r: 6, strokeWidth: 0, fill: k.color }}
                animationDuration={500}
                isAnimationActive={!zoomEnabled}
              />
            ))}
            {zoomEnabled && (
              <Brush 
                dataKey="time" 
                height={40} 
                stroke="#D4AF37" 
                fill="#05070A"
                gap={10}
                travellerWidth={10}
                className="recharts-brush"
                startIndex={Math.max(0, chartData.length - 10)}
              >
                <LineChart>
                  <Line type="monotone" dataKey="24K" stroke="#D4AF37" dot={false} />
                </LineChart>
              </Brush>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800/50 relative z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <Clock size={14} className="text-amber-500" />
            {t.update}
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <RefreshCw size={14} className="text-emerald-500 animate-spin-slow" />
            {language === 'ar' ? 'كل 5 ثوانٍ' : 'Every 5 seconds'}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setZoomEnabled(!zoomEnabled)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
              zoomEnabled 
                ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-lg shadow-amber-500/20' 
                : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:text-amber-500'
            }`}
          >
            <Search size={14} />
            {t.zoom}
          </button>
          <button className="p-2 hover:bg-white/5 rounded-xl text-slate-500 hover:text-amber-500 transition-all">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RealTimeKaratChart;
