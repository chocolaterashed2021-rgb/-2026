
import React, { useState } from 'react';
import { Globe, ArrowRightLeft, Info, TrendingUp, MapPin } from 'lucide-react';
import { Language, Currency } from '../types';

interface PriceComparisonProps {
  language: Language;
  currentDubaiPrice: number;
}

const PriceComparison: React.FC<PriceComparisonProps> = ({ language, currentDubaiPrice }) => {
  const isAr = language === 'ar';

  const MARKETS = [
    { id: 'india', name: { ar: 'الهند', en: 'India' }, priceFactor: 1.12, tax: '15%' },
    { id: 'uk', name: { ar: 'المملكة المتحدة', en: 'UK' }, priceFactor: 1.08, tax: '20%' },
    { id: 'usa', name: { ar: 'الولايات المتحدة', en: 'USA' }, priceFactor: 1.05, tax: '7%' },
  ];

  return (
    <div className="glass-card rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500" />
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
            <Globe size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold serif text-white">
              {isAr ? 'مقارنة الأسعار العالمية' : 'Global Price Comparison'}
            </h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              {isAr ? 'دبي مقابل الأسواق العالمية' : 'Dubai vs Global Markets'}
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-xl text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">
          <TrendingUp size={14} />
          {isAr ? 'دبي هي الأرخص' : 'Dubai is Cheapest'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MARKETS.map(market => {
          const marketPrice = currentDubaiPrice * market.priceFactor;
          const difference = marketPrice - currentDubaiPrice;
          const percentDiff = ((marketPrice / currentDubaiPrice) - 1) * 100;

          return (
            <div key={market.id} className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400">
                  <MapPin size={16} />
                </div>
                <h4 className="font-bold text-white">{isAr ? market.name.ar : market.name.en}</h4>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{isAr ? 'السعر التقديري' : 'Est. Price'}</div>
                  <div className="text-lg font-bold text-white">
                    {Math.round(marketPrice).toLocaleString()} <span className="text-[10px] text-slate-500">AED</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-rose-500/10 rounded-2xl border border-rose-500/20">
                  <div className="text-[10px] text-rose-500 font-bold uppercase tracking-widest">{isAr ? 'فرق السعر' : 'Difference'}</div>
                  <div className="text-sm font-bold text-rose-500">
                    +{Math.round(percentDiff)}%
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[9px] text-slate-500 italic">
                  <Info size={12} />
                  {isAr ? `يشمل ضريبة ${market.tax}` : `Includes ${market.tax} tax`}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex items-start gap-4">
        <ArrowRightLeft size={20} className="text-amber-500 shrink-0 mt-1" />
        <p className="text-xs text-slate-400 leading-relaxed">
          {isAr 
            ? 'تعتبر دبي واحدة من أفضل الأماكن لشراء الذهب عالمياً بسبب الإعفاءات الضريبية والمنافسة العالية بين التجار. الأسعار المذكورة أعلاه هي تقديرية بناءً على متوسط الضرائب والرسوم في كل دولة.'
            : 'Dubai is considered one of the best places to buy gold globally due to tax exemptions and high competition among traders. The prices above are estimates based on average taxes and fees in each country.'}
        </p>
      </div>
    </div>
  );
};

export default PriceComparison;
