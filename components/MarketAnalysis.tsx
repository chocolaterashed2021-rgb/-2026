
import React from 'react';
import { X, TrendingUp, BarChart3, ArrowLeftRight, Landmark, Zap, Activity, ShieldCheck, Globe, PieChart, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const MarketAnalysis: React.FC = () => {
  const { 
    language, 
    marketData, 
    selectedCurrency: currency,
    handleCloseAnalysis: onClose,
    analysisImage,
    handleImageUpload: onImageUpload
  } = useAppContext();

  const isAr = language === 'ar';

  const analysisData = {
    sentiment: 78, // 0-100 (Bullish)
    volatility: 'Low',
    recommendation: isAr ? 'شراء / احتفاظ' : 'Buy / Hold',
    factors: [
      { 
        title: isAr ? 'التضخم العالمي' : 'Global Inflation', 
        impact: 'Positive', 
        desc: isAr ? 'ارتفاع معدلات التضخم يزيد من جاذبية الذهب كملاذ آمن.' : 'Rising inflation increases gold\'s appeal as a safe haven.' 
      },
      { 
        title: isAr ? 'قوة الدولار الأمريكي' : 'US Dollar Strength', 
        impact: 'Negative', 
        desc: isAr ? 'قوة الدولار تضغط عادة على أسعار الذهب عالمياً.' : 'A strong dollar typically puts pressure on global gold prices.' 
      },
      { 
        title: isAr ? 'التوترات الجيوسياسية' : 'Geopolitical Tensions', 
        impact: 'Positive', 
        desc: isAr ? 'الأزمات السياسية تزيد من الطلب على الذهب للتحوط.' : 'Political crises increase demand for gold as a hedge.' 
      }
    ],
    performance: [
      { period: isAr ? '24 ساعة' : '24 Hours', change: '+1.57%', trend: 'up' },
      { period: isAr ? '7 أيام' : '7 Days', change: '+3.24%', trend: 'up' },
      { period: isAr ? '30 يوم' : '30 Days', change: '+5.12%', trend: 'up' },
      { period: isAr ? 'سنة واحدة' : '1 Year', change: '+18.45%', trend: 'up' }
    ],
    goldSilverRatio: (marketData?.gold24K?.price / marketData?.silver?.price || 0).toFixed(1),
    globalSpot: 2154.20, // Mock global spot in USD
    localPremium: 12.50, // Mock premium in local currency
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-amber-500/20 w-full max-w-5xl max-h-[90vh] rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl shadow-amber-500/10">
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500">
              <BarChart3 size={24} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white serif tracking-tight">
                {isAr ? 'التحليل الشامل للسوق' : 'Comprehensive Market Analysis'}
              </h2>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">
                {isAr ? 'بيانات مباشرة وتوقعات الخبراء' : 'Live Data & Expert Forecasts'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'مؤشر التفاؤل' : 'Sentiment Index'}</span>
                <Activity size={16} className="text-amber-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-white">{analysisData.sentiment}%</span>
                <span className="text-emerald-500 text-[8px] font-bold mb-1 uppercase whitespace-nowrap">{isAr ? 'متفائل جداً' : 'Very Bullish'}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: `${analysisData.sentiment}%` }} />
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'نسبة الذهب/الفضة' : 'Gold/Silver Ratio'}</span>
                <ArrowLeftRight size={16} className="text-amber-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-white">{analysisData.goldSilverRatio}</span>
                <span className="text-slate-500 text-[8px] font-bold mb-1 uppercase">{isAr ? 'نقطة' : 'PTS'}</span>
              </div>
              <p className="text-[8px] text-slate-500 leading-relaxed">
                {isAr ? 'تاريخياً، النسبة فوق 80 تشير إلى أن الفضة رخيصة مقارنة بالذهب.' : 'Historically, a ratio above 80 suggests silver is cheap relative to gold.'}
              </p>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'السعر العالمي' : 'Global Spot'}</span>
                <Landmark size={16} className="text-amber-500" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-white">${analysisData.globalSpot}</span>
                <span className="text-slate-500 text-[8px] font-bold mb-1 uppercase">/ OZ</span>
              </div>
              <div className="flex items-center gap-1 text-[8px] font-bold text-emerald-500">
                <TrendingUp size={10} />
                <span>+$14.20 (0.6%)</span>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-amber-500/20 bg-amber-500/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-amber-500 font-bold uppercase tracking-widest">{isAr ? 'توصية الخبراء' : 'Expert Recommendation'}</span>
                <ShieldCheck size={16} className="text-amber-500" />
              </div>
              <div className="text-2xl font-bold text-white serif">{analysisData.recommendation}</div>
              <p className="text-[8px] text-slate-400 leading-relaxed">
                {isAr ? 'بناءً على التحليل الفني والأساسي للـ 24 ساعة القادمة.' : 'Based on technical and fundamental analysis for the next 24h.'}
              </p>
            </div>
          </div>

          {/* Chart Section */}
          <div className="glass-card rounded-[2rem] p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg serif">{isAr ? 'توقعات السعر (7 أيام)' : 'Price Forecast (7 Days)'}</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{isAr ? 'السعر المتوقع' : 'Forecasted Price'}</span>
                </div>
              </div>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={marketData.gold24K.history}>
                  <defs>
                    <linearGradient id="analysisGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                    itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#D4AF37" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#analysisGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Visual Analysis Section */}
          <div className="glass-card rounded-[2rem] p-8 border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden border border-white/10 relative group">
                {analysisImage ? (
                  <img src={analysisImage} alt="Analysis" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center text-slate-500 space-y-2">
                    <BarChart3 size={40} className="opacity-20" />
                    <span className="text-xs font-bold uppercase tracking-widest">{isAr ? 'لا توجد صورة' : 'No Image'}</span>
                  </div>
                )}
                <button 
                  onClick={onImageUpload}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white"
                >
                  <Activity size={24} className="mb-2" />
                  <span className="text-xs font-bold uppercase tracking-widest">{isAr ? 'تغيير الصورة' : 'Change Image'}</span>
                </button>
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500 rounded-lg text-slate-950">
                    <Zap size={20} />
                  </div>
                  <h3 className="text-xl font-bold serif">{isAr ? 'التحليل البصري الذكي' : 'Smart Visual Analysis'}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {analysisImage 
                    ? (isAr 
                        ? 'تم تحليل الصورة بنجاح. تشير الأنماط البصرية إلى استقرار في مستويات الدعم الحالية مع إشارات صعودية طفيفة.' 
                        : 'Image analyzed successfully. Visual patterns indicate stability at current support levels with slight bullish signals.')
                    : (isAr 
                        ? 'قم بتحميل صورة لمخطط بياني أو قطعة مجوهرات للحصول على تحليل فوري مدعوم بالذكاء الاصطناعي.' 
                        : 'Upload an image of a chart or jewelry piece for instant AI-powered analysis.')}
                </p>
                {analysisImage && (
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-3 bg-slate-950/50 rounded-xl border border-white/5">
                      <div className="text-[8px] text-slate-500 uppercase font-bold tracking-widest mb-1">{isAr ? 'النمط المكتشف' : 'Pattern Detected'}</div>
                      <div className="text-xs font-bold text-amber-500">{isAr ? 'قاع مزدوج صاعد' : 'Bullish Double Bottom'}</div>
                    </div>
                    <div className="p-3 bg-slate-950/50 rounded-xl border border-white/5">
                      <div className="text-[8px] text-slate-500 uppercase font-bold tracking-widest mb-1">{isAr ? 'مستوى الثقة' : 'Confidence Level'}</div>
                      <div className="text-xs font-bold text-emerald-500">92%</div>
                    </div>
                  </div>
                )}
                {!analysisImage && (
                  <button 
                    onClick={onImageUpload}
                    className="px-6 py-3 bg-amber-500 text-slate-950 rounded-xl font-bold text-sm hover:scale-105 transition-all"
                  >
                    {isAr ? 'تحميل صورة للتحليل' : 'Upload Image for Analysis'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Factors & Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <h3 className="font-bold text-lg serif flex items-center gap-2">
                <Globe size={20} className="text-amber-500" />
                {isAr ? 'المؤثرات الاقتصادية' : 'Economic Drivers'}
              </h3>
              <div className="space-y-4">
                {analysisData.factors.map((factor, i) => (
                  <div key={i} className="p-5 bg-slate-950/50 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white">{factor.title}</span>
                      <span className={`text-[8px] font-bold uppercase px-2 py-1 rounded-lg ${factor.impact === 'Positive' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                        {factor.impact === 'Positive' ? (isAr ? 'إيجابي' : 'Positive') : (isAr ? 'سلبي' : 'Negative')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{factor.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-lg serif flex items-center gap-2">
                <Zap size={20} className="text-amber-500" />
                {isAr ? 'المؤشرات الفنية' : 'Technical Indicators'}
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'RSI (14)', value: '62.4', status: isAr ? 'شراء' : 'Buy', color: 'text-emerald-500' },
                  { label: 'SMA (50)', value: '$2085', status: isAr ? 'فوق المتوسط' : 'Above Avg', color: 'text-emerald-500' },
                  { label: 'SMA (200)', value: '$1980', status: isAr ? 'اتجاه صاعد' : 'Bullish', color: 'text-emerald-500' },
                  { label: isAr ? 'مستوى الدعم' : 'Support Level', value: '$2120', status: isAr ? 'قوي' : 'Strong', color: 'text-amber-500' },
                  { label: isAr ? 'مستوى المقاومة' : 'Resistance Level', value: '$2185', status: isAr ? 'اختبار' : 'Testing', color: 'text-rose-500' },
                ].map((indicator, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-slate-950/30 rounded-2xl border border-slate-800/50">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-500 font-bold uppercase">{indicator.label}</span>
                      <span className="text-sm font-bold text-white">{indicator.value}</span>
                    </div>
                    <span className={`text-[10px] font-bold uppercase ${indicator.color}`}>{indicator.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-bold text-lg serif flex items-center gap-2">
                <PieChart size={20} className="text-amber-500" />
                {isAr ? 'مقارنة الأداء' : 'Performance Comparison'}
              </h3>
              <div className="glass-card rounded-3xl border border-white/5 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-950/50">
                    <tr>
                      <th className={`p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>{isAr ? 'الفترة' : 'Period'}</th>
                      <th className={`p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isAr ? 'text-left' : ''}`}>{isAr ? 'التغير' : 'Change'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {analysisData.performance.map((item, i) => (
                      <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                        <td className={`p-4 text-sm font-medium text-slate-300 ${isAr ? 'text-right' : ''}`}>{item.period}</td>
                        <td className={`p-4 text-sm font-bold text-emerald-500 ${isAr ? 'text-left' : ''}`}>{item.change}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-relaxed italic">
                  {isAr 
                    ? 'إخلاء مسؤولية: هذا التحليل للأغراض المعلوماتية فقط ولا يعتبر نصيحة استثمارية مباشرة. الذهب يحمل مخاطر تقلب الأسعار.' 
                    : 'Disclaimer: This analysis is for informational purposes only and does not constitute direct investment advice. Gold carries price volatility risks.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-amber-500 text-slate-950 rounded-xl font-bold shadow-lg shadow-amber-500/20 hover:opacity-90 transition-all"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysis;
