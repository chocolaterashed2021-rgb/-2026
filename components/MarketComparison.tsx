
import React, { useMemo } from 'react';
import { Globe, ArrowRightLeft, TrendingUp, TrendingDown, Info, Landmark, MapPin } from 'lucide-react';
import { Language, Currency, GoldMarketData } from '../types';

interface MarketComparisonProps {
  language: Language;
  currency: Currency;
  marketData: GoldMarketData;
}

const MarketComparison: React.FC<MarketComparisonProps> = ({ language, currency, marketData }) => {
  const isAr = language === 'ar';

  const globalMarkets = useMemo(() => {
    const dubaiPrice = marketData.gold24K.price;
    return [
      { id: 'dubai', name: isAr ? 'دبي (الإمارات)' : 'Dubai (UAE)', price: dubaiPrice, status: 'base' },
      { id: 'riyadh', name: isAr ? 'الرياض (السعودية)' : 'Riyadh (KSA)', price: dubaiPrice * 1.02, status: 'higher' },
      { id: 'mumbai', name: isAr ? 'مومباي (الهند)' : 'Mumbai (India)', price: dubaiPrice * 1.15, status: 'higher' },
      { id: 'london', name: isAr ? 'لندن (بريطانيا)' : 'London (UK)', price: dubaiPrice * 1.05, status: 'higher' },
      { id: 'ny', name: isAr ? 'نيويورك (أمريكا)' : 'New York (USA)', price: dubaiPrice * 1.03, status: 'higher' },
      { id: 'istanbul', name: isAr ? 'اسطنبول (تركيا)' : 'Istanbul (Turkey)', price: dubaiPrice * 1.08, status: 'higher' },
    ];
  }, [marketData, isAr]);

  const t = {
    title: isAr ? 'مقارنة الأسعار العالمية' : 'Global Price Comparison',
    subtitle: isAr ? 'قارن أسعار دبي مع أهم أسواق الذهب العالمية' : 'Compare Dubai prices with major global gold hubs',
    market: isAr ? 'السوق' : 'Market',
    price: isAr ? 'السعر للجرام' : 'Price per Gram',
    diff: isAr ? 'الفرق عن دبي' : 'Diff from Dubai',
    insight: isAr ? 'لماذا دبي؟' : 'Why Dubai?',
    insightText: isAr 
      ? 'تعتبر دبي من أرخص أماكن شراء الذهب عالمياً بسبب الإعفاءات الضريبية والمنافسة العالية في سوق الذهب.' 
      : 'Dubai is one of the cheapest places to buy gold globally due to tax exemptions and high competition in the Gold Souk.',
    taxFree: isAr ? 'معفى من الضرائب' : 'Tax Free Shopping',
    verified: isAr ? 'جودة مضمونة' : 'Guaranteed Quality'
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white serif flex items-center gap-3">
            <Globe className="text-amber-500" />
            {t.title}
          </h2>
          <p className="text-slate-500 text-sm mt-1">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-[2.5rem] border border-white/5 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-950/50">
                <tr>
                  <th className={`p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>{t.market}</th>
                  <th className={`p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>{t.price}</th>
                  <th className={`p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>{t.diff}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {globalMarkets.map((m) => {
                  const diff = ((m.price - globalMarkets[0].price) / globalMarkets[0].price) * 100;
                  return (
                    <tr key={m.id} className={`hover:bg-slate-800/30 transition-colors ${m.id === 'dubai' ? 'bg-amber-500/5' : ''}`}>
                      <td className={`p-6 flex items-center gap-3 ${isAr ? 'text-right' : ''}`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${m.id === 'dubai' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                          <MapPin size={16} />
                        </div>
                        <span className="font-bold text-white">{m.name}</span>
                      </td>
                      <td className={`p-6 font-mono text-sm ${isAr ? 'text-right' : ''}`}>
                        {m.price.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-[10px] text-slate-500">{currency}</span>
                      </td>
                      <td className={`p-6 ${isAr ? 'text-right' : ''}`}>
                        {m.id === 'dubai' ? (
                          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{isAr ? 'الأساس' : 'Base'}</span>
                        ) : (
                          <div className="flex items-center gap-1 text-rose-500 font-bold text-sm">
                            <TrendingUp size={14} />
                            +{diff.toFixed(1)}%
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-[2.5rem] border border-amber-500/20 bg-amber-500/5 space-y-6">
            <div className="p-4 bg-amber-500/10 rounded-2xl text-amber-500 w-fit">
              <Landmark size={24} />
            </div>
            <h3 className="text-xl font-bold serif text-white">{t.insight}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.insightText}
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-300">{t.taxFree}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-300">{t.verified}</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-950/50 border border-slate-800 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-amber-500">
              <Info size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">{isAr ? 'نصيحة للمسافرين' : 'Traveler Tip'}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isAr 
                ? 'عند السفر من دبي، يمكنك استرداد ضريبة القيمة المضافة (VAT) في المطار للسياح.' 
                : 'When traveling from Dubai, tourists can claim VAT refunds at the airport for gold purchases.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketComparison;
