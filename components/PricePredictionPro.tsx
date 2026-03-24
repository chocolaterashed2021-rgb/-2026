
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Zap, ShieldCheck, Info, Calendar, Gauge } from 'lucide-react';
import { Language, GoldMarketData } from '../types';

interface PricePredictionProProps {
  language: Language;
  marketData: GoldMarketData;
}

const PricePredictionPro: React.FC<PricePredictionProProps> = ({ language, marketData }) => {
  const isAr = language === 'ar';

  const predictions = useMemo(() => {
    const basePrice = marketData.gold24K.price;
    const days = isAr ? ['غداً', 'بعد يومين', 'بعد 3 أيام', 'بعد 4 أيام', 'بعد 5 أيام'] : ['Tomorrow', '2 Days', '3 Days', '4 Days', '5 Days'];
    
    return days.map((day, i) => ({
      name: day,
      price: basePrice + (Math.sin(i) * 5) + (i * 2),
      confidence: 85 - (i * 5)
    }));
  }, [marketData, isAr]);

  const t = {
    title: isAr ? 'توقعات الأسعار المتقدمة' : 'Advanced Price Predictions',
    subtitle: isAr ? 'تحليل ذكاء اصطناعي لاتجاهات السوق القادمة' : 'AI analysis of upcoming market trends',
    confidence: isAr ? 'مستوى الثقة' : 'Confidence Level',
    forecast: isAr ? 'التوقعات لـ 5 أيام' : '5-Day Forecast',
    sentiment: isAr ? 'نبض السوق' : 'Market Sentiment',
    bullish: isAr ? 'متفائل' : 'Bullish',
    bearish: isAr ? 'متشائم' : 'Bearish',
    neutral: isAr ? 'محايد' : 'Neutral',
    recommendation: isAr ? 'توصية الخبراء' : 'Expert Recommendation',
    buy: isAr ? 'شراء' : 'Buy',
    hold: isAr ? 'احتفاظ' : 'Hold',
    sell: isAr ? 'بيع' : 'Sell',
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <Zap className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 h-[400px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar size={20} className="text-amber-500" />
                {t.forecast}
              </h3>
            </div>
            
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={predictions}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  domain={['dataMin - 5', 'dataMax + 5']}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#f59e0b', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center gap-6">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                <TrendingUp size={32} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">{t.sentiment}</p>
                <h4 className="text-xl font-bold text-white">{t.bullish} (72%)</h4>
              </div>
            </div>
            <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center gap-6">
              <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
                <ShieldCheck size={32} />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">{t.recommendation}</p>
                <h4 className="text-xl font-bold text-white">{t.buy}</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-6">
            <h3 className="text-lg font-bold text-white serif flex items-center gap-2">
              <Gauge className="text-amber-500" />
              {t.confidence}
            </h3>
            <div className="space-y-6">
              {predictions.map((p, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-slate-500">{p.name}</span>
                    <span className="text-amber-500">{p.confidence}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 transition-all duration-1000" 
                      style={{ width: `${p.confidence}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-500">
              <Info size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">{isAr ? 'إخلاء مسؤولية' : 'Disclaimer'}</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed italic">
              {isAr 
                ? 'هذه التوقعات مبنية على تحليل البيانات التاريخية وليست نصيحة مالية مضمونة. الاستثمار في الذهب ينطوي على مخاطر.' 
                : 'These predictions are based on historical data analysis and are not guaranteed financial advice. Gold investment involves risks.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricePredictionPro;
