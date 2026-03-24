import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, TrendingDown, Clock, Calendar, Info, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartsUI: React.FC = () => {
  const data = [
    { name: '01', price: 2320 },
    { name: '05', price: 2345 },
    { name: '10', price: 2330 },
    { name: '15', price: 2360 },
    { name: '20', price: 2385 },
    { name: '25', price: 2370 },
    { name: '30', price: 2395 },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">تحليلات السوق المتقدمة</h1>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37]">
          <BarChart3 size={22} />
        </div>
      </header>

      {/* Main Chart Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-1">سعر الذهب (24K)</h3>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold">$2,395.40</span>
                <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                  <TrendingUp size={12} />
                  +2.4%
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map((t) => (
                <button key={t} className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${t === '1M' ? 'bg-[#D4AF37] text-black' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#ffffff20" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  hide 
                  domain={['dataMin - 50', 'dataMax + 50']} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#05070A', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#D4AF37" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      </motion.div>

      {/* AI Market Prediction */}
      <section className="bg-gradient-to-r from-blue-500/10 to-transparent rounded-2xl p-5 border-l-4 border-blue-500 flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]">
          <Zap size={24} fill="currentColor" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-blue-400">توقعات AI للأسعار</h4>
          <p className="text-xs text-gray-300 leading-relaxed">بناءً على الأنماط الحالية، نتوقع ارتفاعاً بنسبة 3% في الأسبوع القادم مع استمرار قوة الطلب.</p>
        </div>
      </section>

      {/* Market Indicators */}
      <section className="space-y-4">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <Calendar size={16} className="text-[#D4AF37]" /> مؤشرات السوق الفنية
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'RSI (14)', value: '62.5', status: 'Neutral', color: 'text-amber-500' },
            { label: 'MACD', value: 'Bullish', status: 'Strong', color: 'text-green-500' },
            { label: 'Moving Avg', value: 'Buy', status: 'Strong', color: 'text-green-500' },
            { label: 'Volatility', value: 'Low', status: 'Stable', color: 'text-blue-500' },
          ].map((indicator, i) => (
            <div key={i} className="glass-card rounded-2xl p-4 border-white/5">
              <p className="text-[10px] text-gray-500 font-bold mb-1 uppercase tracking-widest">{indicator.label}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold">{indicator.value}</span>
                <span className={`text-[8px] font-bold uppercase ${indicator.color}`}>{indicator.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          البيانات المعروضة تتأخر بـ 15 دقيقة عن السوق الفعلي. التحليلات الفنية هي أدوات مساعدة وليست ضمانات للربح المستقبلي.
        </p>
      </div>
    </div>
  );
};

export default ChartsUI;
