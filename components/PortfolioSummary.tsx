
import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, PieChart } from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';

const PortfolioSummary: React.FC = () => {
  const { 
    language, 
    selectedCurrency: currency, 
    userProfile 
  } = useAppContext();

  const { totalWeight, totalValue, change24h } = userProfile.portfolio;
  const isAr = language === 'ar';
  const isPositive = change24h >= 0;

  return (
    <div className="glass-card rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-amber-500/10 transition-all duration-1000" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <Wallet size={14} className="text-amber-500" />
            {isAr ? 'إجمالي قيمة المحفظة' : 'Total Portfolio Value'}
          </div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-4xl font-bold text-white serif tracking-tight">
              {totalValue.toLocaleString()}
            </h2>
            <span className="text-lg font-bold text-amber-500">{currency}</span>
          </div>
          <div className={`flex items-center gap-1.5 text-xs font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {isPositive ? '+' : ''}{change24h}% 
            <span className="text-slate-500 font-normal ml-1">
              {isAr ? 'آخر 24 ساعة' : 'last 24h'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:border-l border-white/10 md:pl-8">
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              {isAr ? 'إجمالي الوزن' : 'Total Weight'}
            </div>
            <div className="text-xl font-bold text-white">
              {totalWeight} <span className="text-xs text-slate-500 font-normal">g</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">
              {isAr ? 'عدد القطع' : 'Items'}
            </div>
            <div className="text-xl font-bold text-white">
              12
            </div>
          </div>
        </div>

        <button className="p-4 bg-white/5 hover:bg-amber-500 hover:text-slate-950 rounded-2xl transition-all group/btn">
          <PieChart size={24} className="group-hover/btn:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default PortfolioSummary;
