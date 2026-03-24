import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { GoldPrice, Currency } from '../types';

interface PriceCardProps {
  label: string;
  data: GoldPrice;
  language?: 'ar' | 'en';
  currency?: Currency;
  onBuy?: () => void;
  onSell?: () => void;
}

const PriceCard: React.FC<PriceCardProps> = ({ label, data, language = 'ar', currency = 'AED', onBuy, onSell }) => {
  const isUp = data.trend === 'up';
  const isDown = data.trend === 'down';

  const currencyLabels: Record<Currency, string> = {
    AED: language === 'ar' ? 'درهم/جرام' : 'AED/g',
    SAR: language === 'ar' ? 'ريال/جرام' : 'SAR/g',
    USD: language === 'ar' ? 'دولار/جرام' : 'USD/g',
    JPY: language === 'ar' ? 'ين/جرام' : 'JPY/g',
  };

  return (
    <div className="glass-card rounded-[2rem] p-6 hover:border-amber-500/40 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-amber-500/10 transition-all" />
      
      <div className="flex justify-between items-center mb-6 relative z-10">
        <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{label}</span>
        <div className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${isUp ? 'bg-emerald-500/10 text-emerald-500' : isDown ? 'bg-rose-500/10 text-rose-500' : 'bg-slate-500/10 text-slate-500'}`}>
          {isUp ? <TrendingUp size={12} /> : isDown ? <TrendingDown size={12} /> : <Minus size={12} />}
          {Math.abs(data.change)}%
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-6 relative z-10">
        <span className="text-4xl font-bold tracking-tight group-hover:gold-text transition-all">{data.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{currencyLabels[currency]}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800/50 relative z-10 mb-6">
        <div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">{language === 'ar' ? 'بيع' : 'Sell'}</p>
          <p className="text-base font-bold text-slate-300">{(data.sellPrice || data.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">{language === 'ar' ? 'شراء' : 'Buy'}</p>
          <p className="text-base font-bold text-amber-500">{(data.buyPrice || data.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 relative z-10">
        <button 
          onClick={onSell}
          className="py-3 bg-slate-950/50 hover:bg-slate-900 text-slate-400 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border border-slate-800 active:scale-95"
        >
          {language === 'ar' ? 'بيع' : 'Sell'}
        </button>
        <button 
          onClick={onBuy}
          className="py-3 gold-gradient hover:opacity-90 text-slate-950 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg shadow-amber-500/20 active:scale-95"
        >
          {language === 'ar' ? 'شراء' : 'Buy'}
        </button>
      </div>
    </div>
  );
};

export default PriceCard;