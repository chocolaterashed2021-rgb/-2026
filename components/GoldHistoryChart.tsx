
import React, { useState, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend 
} from 'recharts';
import { Calendar, TrendingUp, TrendingDown, Clock, ChevronDown } from 'lucide-react';
import { Language, Currency } from '../types';

interface GoldHistoryChartProps {
  language: Language;
  karat: string;
  currentPrice: number;
  currency?: Currency;
  history?: { time: string; price: number }[];
  onKaratChange?: (karat: string) => void;
}

type Period = '1D' | '7D' | '30D' | '1Y';

const GoldHistoryChart: React.FC<GoldHistoryChartProps> = ({ language, karat, currentPrice, currency = 'AED', history, onKaratChange }) => {
  const [period, setPeriod] = useState<Period>('7D');
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [isKaratMenuOpen, setIsKaratMenuOpen] = useState(false);

  const karats = ['24K', '22K', '21K', '18K', '14K'];

  // Use provided history if available, otherwise generate mock data
  const data = useMemo(() => {
    if (history && history.length > 0) {
      return history.map(h => ({
        date: h.time,
        price: h.price
      }));
    }

    let points = 0;
    if (period === '1D') points = 24;
    else if (period === '7D') points = 7;
    else if (period === '30D') points = 30;
    else if (period === '1Y') points = 12;

    const result = [];
    const now = new Date();
    
    for (let i = points; i >= 0; i--) {
      const date = new Date();
      if (period === '1D') {
        date.setHours(now.getHours() - i);
      } else if (period === '7D' || period === '30D') {
        date.setDate(now.getDate() - i);
      } else if (period === '1Y') {
        date.setMonth(now.getMonth() - i);
      }

      // Generate a semi-realistic random walk
      const base = currentPrice * 0.98;
      const variance = currentPrice * 0.04;
      const randomFactor = Math.sin(i * 0.8) * (variance * 0.5) + (Math.random() * variance);
      
      let dateLabel = '';
      if (period === '1D') {
        dateLabel = date.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' });
      } else if (period === '1Y') {
        dateLabel = date.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', year: '2-digit' });
      } else {
        dateLabel = date.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' });
      }

      result.push({
        date: dateLabel,
        price: parseFloat((base + randomFactor).toFixed(2)),
      });
    }
    return result;
  }, [period, currentPrice, language]);

  const t = {
    title: language === 'ar' ? `تاريخ أسعار الذهب (${karat})` : `Gold Price History (${karat})`,
    subtitle: language === 'ar' ? 'تحليل الاتجاهات السعرية' : 'Price trend analysis',
    high: language === 'ar' ? 'أعلى سعر' : 'High',
    low: language === 'ar' ? 'أقل سعر' : 'Low',
    avg: language === 'ar' ? 'المتوسط' : 'Average',
    period1d: language === 'ar' ? 'يوم' : '1 Day',
    period7d: language === 'ar' ? '7 أيام' : '7 Days',
    period30d: language === 'ar' ? '30 يوم' : '30 Days',
    period1y: language === 'ar' ? 'سنة' : '1 Year',
  };

  const stats = useMemo(() => {
    const prices = data.map(d => d.price);
    return {
      max: Math.max(...prices),
      min: Math.min(...prices),
      avg: (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2)
    };
  }, [data]);

  return (
    <div className="glass-card rounded-[2rem] p-8 shadow-2xl space-y-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full -ml-32 -mt-32 blur-3xl" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="p-4 gold-gradient rounded-2xl text-slate-950 shadow-lg shadow-amber-500/20">
            <TrendingUp size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-xl text-white serif tracking-tight">{t.title}</h3>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded-full">
                <div className="w-1 h-1 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[7px] font-black text-rose-500 tracking-tighter">LIVE</span>
              </div>
              <div className="relative">
                <button 
                  onClick={() => setIsKaratMenuOpen(!isKaratMenuOpen)}
                  className="p-1 hover:bg-white/5 rounded-lg text-amber-500 transition-all"
                >
                  <ChevronDown size={18} className={`transition-transform ${isKaratMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isKaratMenuOpen && (
                  <div className="absolute top-full left-0 mt-2 w-32 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-[100] overflow-hidden animate-in fade-in zoom-in duration-200">
                    {karats.map(k => (
                      <button
                        key={k}
                        onClick={() => {
                          onKaratChange?.(k);
                          setIsKaratMenuOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-xs font-bold hover:bg-amber-500/10 transition-all ${karat === k ? 'text-amber-500 bg-amber-500/5' : 'text-slate-400'}`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex bg-slate-950/50 p-1 rounded-2xl border border-slate-800 backdrop-blur-md">
          {(['1D', '7D', '30D', '1Y'] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                period === p 
                  ? 'gold-gradient text-slate-950 shadow-lg' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {p === '1D' ? t.period1d : p === '7D' ? t.period7d : p === '30D' ? t.period30d : t.period1y}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 relative z-10">
        <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-800/50 group hover:border-emerald-500/20 transition-all">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">{t.high}</p>
          <p className="text-xl font-bold text-emerald-500 tracking-tight">{stats.max} <span className="text-[10px] text-slate-500 ml-1">{currency}</span></p>
        </div>
        <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-800/50 group hover:border-rose-500/20 transition-all">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">{t.low}</p>
          <p className="text-xl font-bold text-rose-500 tracking-tight">{stats.min} <span className="text-[10px] text-slate-500 ml-1">{currency}</span></p>
        </div>
        <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-800/50 group hover:border-amber-500/20 transition-all">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2">{t.avg}</p>
          <p className="text-xl font-bold text-amber-500 tracking-tight">{stats.avg} <span className="text-[10px] text-slate-500 ml-1">{currency}</span></p>
        </div>
      </div>

      <div className="h-[350px] w-full mt-4 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPriceHistory" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.2} />
              <XAxis 
                dataKey="date" 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                reversed={language === 'ar'}
                tick={{ fill: '#64748b', fontWeight: 'bold' }}
                interval={period === '1D' ? 3 : 'preserveStartEnd'}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                domain={['dataMin - 2', 'dataMax + 2']}
                orientation={language === 'ar' ? 'right' : 'left'}
                tick={{ fill: '#64748b', fontWeight: 'bold' }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#05070A', 
                  border: '1px solid rgba(212, 175, 55, 0.4)', 
                  borderRadius: '16px',
                  fontSize: '12px',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                  backdropFilter: 'blur(10px)'
                }}
                itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                cursor={{ stroke: '#D4AF37', strokeWidth: 2, strokeDasharray: '5 5' }}
                formatter={(value: number) => [`${value} ${currency}`, language === 'ar' ? 'السعر' : 'Price']}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke="#D4AF37" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorPriceHistory)" 
                animationDuration={1500}
                activeDot={{ r: 8, fill: '#D4AF37', stroke: '#05070A', strokeWidth: 2 }}
              />
            </AreaChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.2} />
              <XAxis 
                dataKey="date" 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                reversed={language === 'ar'}
                tick={{ fill: '#64748b', fontWeight: 'bold' }}
                interval={period === '1D' ? 3 : 'preserveStartEnd'}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                domain={['dataMin - 2', 'dataMax + 2']}
                orientation={language === 'ar' ? 'right' : 'left'}
                tick={{ fill: '#64748b', fontWeight: 'bold' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#05070A', 
                  border: '1px solid rgba(212, 175, 55, 0.4)', 
                  borderRadius: '16px',
                  fontSize: '12px',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                  backdropFilter: 'blur(10px)'
                }}
                itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                cursor={{ stroke: '#D4AF37', strokeWidth: 2, strokeDasharray: '5 5' }}
                formatter={(value: number) => [`${value} ${currency}`, language === 'ar' ? 'السعر' : 'Price']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#D4AF37" 
                strokeWidth={4}
                dot={{ r: 4, fill: '#D4AF37', strokeWidth: 2, stroke: '#05070A' }}
                activeDot={{ r: 8, strokeWidth: 2, stroke: '#05070A', fill: '#D4AF37' }}
                animationDuration={1500}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-slate-800/50 relative z-10">
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <Clock size={14} className="text-amber-500" />
          {language === 'ar' ? 'تحديث تلقائي كل 5 دقائق' : 'Auto-updates every 5 minutes'}
        </div>
        <div className="flex bg-slate-950/50 p-1 rounded-2xl border border-slate-800 backdrop-blur-md">
          <button
            onClick={() => setChartType('area')}
            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
              chartType === 'area' 
                ? 'bg-amber-500/20 text-amber-500' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Area
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
              chartType === 'line' 
                ? 'bg-amber-500/20 text-amber-500' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Line
          </button>
        </div>
        <button className="text-[10px] font-bold text-amber-500 hover:text-amber-400 flex items-center gap-2 transition-all group">
          <span className="group-hover:mr-1 transition-all">{language === 'ar' ? 'تحميل التقرير الكامل' : 'Download Full Report'}</span>
          <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-all" />
        </button>
      </div>
    </div>
  );
};

export default GoldHistoryChart;
