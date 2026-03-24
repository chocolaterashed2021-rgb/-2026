
import React, { useState, useMemo } from 'react';
import { Target, Calendar, Coins, TrendingUp, ArrowRight, Info, Sparkles, Wallet, Calculator } from 'lucide-react';
import { Language, Currency, GoldMarketData } from '../types';

interface GoldSavingsPlanProps {
  language: Language;
  currency: Currency;
  marketData: GoldMarketData;
}

const GoldSavingsPlan: React.FC<GoldSavingsPlanProps> = ({ language, currency, marketData }) => {
  const isAr = language === 'ar';
  const [targetWeight, setTargetWeight] = useState<number>(50);
  const [durationMonths, setDurationMonths] = useState<number>(12);
  const [initialSavings, setInitialSavings] = useState<number>(0);
  const [selectedKarat, setSelectedKarat] = useState<string>('24K');

  const currentPrice = useMemo(() => {
    const key = `gold${selectedKarat}` as keyof GoldMarketData;
    return (marketData[key] as any)?.price || 0;
  }, [marketData, selectedKarat]);

  const calculations = useMemo(() => {
    const totalValueNeeded = targetWeight * currentPrice;
    const remainingValue = Math.max(0, totalValueNeeded - initialSavings);
    const monthlySavings = remainingValue / durationMonths;
    const weeklySavings = remainingValue / (durationMonths * 4.33);
    
    return {
      totalValueNeeded,
      remainingValue,
      monthlySavings,
      weeklySavings,
      gramsPerMonth: targetWeight / durationMonths
    };
  }, [targetWeight, durationMonths, initialSavings, currentPrice]);

  const t = {
    title: isAr ? 'خطة ادخار الذهب' : 'Gold Savings Plan',
    subtitle: isAr ? 'خطط لمستقبلك بالذهب' : 'Plan your future with gold',
    targetWeight: isAr ? 'الوزن المستهدف (جرام)' : 'Target Weight (g)',
    duration: isAr ? 'المدة (شهور)' : 'Duration (Months)',
    initial: isAr ? 'المدخرات الحالية' : 'Initial Savings',
    karat: isAr ? 'العيار المفضل' : 'Preferred Karat',
    results: isAr ? 'ملخص الخطة' : 'Plan Summary',
    monthly: isAr ? 'الادخار الشهري المطلوب' : 'Required Monthly Savings',
    weekly: isAr ? 'الادخار الأسبوعي' : 'Weekly Savings',
    totalValue: isAr ? 'القيمة الإجمالية المستهدفة' : 'Total Target Value',
    gramsMonth: isAr ? 'جرام شهرياً' : 'Grams per Month',
    insight: isAr ? 'نصيحة ذكية' : 'Smart Insight',
    insightText: isAr 
      ? 'الادخار بالذهب يحمي قوتك الشرائية من التضخم على المدى الطويل.' 
      : 'Saving in gold protects your purchasing power from inflation in the long run.',
    cta: isAr ? 'ابدأ الادخار الآن' : 'Start Saving Now'
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <Target className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{t.subtitle}</p>
        </div>
        <div className="px-4 py-2 bg-amber-500/10 rounded-2xl border border-amber-500/20 flex items-center gap-2">
          <Sparkles size={16} className="text-amber-500" />
          <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">AI Powered Planning</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Calculator size={14} className="text-amber-500" />
                  {t.targetWeight}
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(Number(e.target.value))}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold text-white focus:border-amber-500 outline-none transition-all"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">g</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="1000" 
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={14} className="text-amber-500" />
                  {t.duration}
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={durationMonths}
                    onChange={(e) => setDurationMonths(Number(e.target.value))}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold text-white focus:border-amber-500 outline-none transition-all"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">M</span>
                </div>
                <div className="flex justify-between gap-2">
                  {[6, 12, 24, 36].map(m => (
                    <button 
                      key={m}
                      onClick={() => setDurationMonths(m)}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-bold transition-all ${durationMonths === m ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-500 hover:text-slate-300'}`}
                    >
                      {m}M
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Wallet size={14} className="text-amber-500" />
                  {t.initial} ({currency})
                </label>
                <input 
                  type="number" 
                  value={initialSavings}
                  onChange={(e) => setInitialSavings(Number(e.target.value))}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Coins size={14} className="text-amber-500" />
                  {t.karat}
                </label>
                <select 
                  value={selectedKarat}
                  onChange={(e) => setSelectedKarat(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 text-xl font-bold text-white focus:border-amber-500 outline-none transition-all appearance-none"
                >
                  {['24K', '22K', '21K', '18K'].map(k => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl flex items-start gap-4">
            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500">
              <Info size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white mb-1">{t.insight}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{t.insightText}</p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-amber-500/20 bg-amber-500/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Target size={120} className="text-amber-500" />
            </div>
            
            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-8">{t.results}</h3>
            
            <div className="space-y-8">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.monthly}</p>
                <p className="text-4xl font-bold text-white tracking-tight">
                  {calculations.monthlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  <span className="text-sm text-amber-500 ml-2">{currency}</span>
                </p>
                <p className="text-xs text-emerald-500 font-bold flex items-center gap-1 mt-1">
                  <TrendingUp size={12} />
                  ≈ {calculations.gramsPerMonth.toFixed(2)} {isAr ? 'جرام' : 'g'} / {isAr ? 'شهر' : 'mo'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">{t.weekly}</p>
                  <p className="text-lg font-bold text-white">{calculations.weeklySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-[10px] text-amber-500">{currency}</span></p>
                </div>
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest mb-1">{t.totalValue}</p>
                  <p className="text-lg font-bold text-white">{calculations.totalValueNeeded.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-[10px] text-amber-500">{currency}</span></p>
                </div>
              </div>

              <button className="w-full py-4 gold-gradient text-slate-950 rounded-2xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                {t.cta}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'مقارنة مع التضخم' : 'Inflation Comparison'}</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">{isAr ? 'القوة الشرائية للذهب' : 'Gold Purchasing Power'}</span>
                <span className="text-emerald-500 font-bold">+12%</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '85%' }} />
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">{isAr ? 'القوة الشرائية للنقد' : 'Cash Purchasing Power'}</span>
                <span className="text-rose-500 font-bold">-4.5%</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500" style={{ width: '45%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldSavingsPlan;
