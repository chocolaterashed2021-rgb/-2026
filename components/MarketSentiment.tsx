
import React from 'react';
import { TrendingUp, TrendingDown, Minus, Info, Zap, BarChart3 } from 'lucide-react';
import { Language } from '../types';

interface MarketSentimentProps {
  language: Language;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  score: number; // 0 to 100
}

const MarketSentiment: React.FC<MarketSentimentProps> = ({ language, sentiment, score }) => {
  const isAr = language === 'ar';

  const getStatusColor = () => {
    if (sentiment === 'bullish') return 'text-emerald-500';
    if (sentiment === 'bearish') return 'text-rose-500';
    return 'text-amber-500';
  };

  const getStatusBg = () => {
    if (sentiment === 'bullish') return 'bg-emerald-500/10 border-emerald-500/20';
    if (sentiment === 'bearish') return 'bg-rose-500/10 border-rose-500/20';
    return 'bg-amber-500/10 border-amber-500/20';
  };

  const getStatusIcon = () => {
    if (sentiment === 'bullish') return <TrendingUp size={20} />;
    if (sentiment === 'bearish') return <TrendingDown size={20} />;
    return <Minus size={20} />;
  };

  const getStatusText = () => {
    if (sentiment === 'bullish') return isAr ? 'تفاؤل شرائي (Bullish)' : 'Bullish Sentiment';
    if (sentiment === 'bearish') return isAr ? 'حذر بيعي (Bearish)' : 'Bearish Sentiment';
    return isAr ? 'محايد (Neutral)' : 'Neutral Sentiment';
  };

  return (
    <div className="glass-card rounded-3xl p-6 border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
            <Zap size={20} />
          </div>
          <h3 className="font-bold text-white text-sm uppercase tracking-widest">
            {isAr ? 'نبض السوق' : 'Market Pulse'}
          </h3>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5 ${getStatusBg()} ${getStatusColor()}`}>
          {getStatusIcon()}
          {getStatusText()}
        </div>
      </div>

      <div className="space-y-6 relative z-10">
        <div className="relative h-2 bg-slate-900/50 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${
              sentiment === 'bullish' ? 'bg-emerald-500' :
              sentiment === 'bearish' ? 'bg-rose-500' :
              'bg-amber-500'
            }`}
            style={{ width: `${score}%` }}
          />
          <div className="absolute top-0 bottom-0 w-0.5 bg-white/30 left-1/2 -translate-x-1/2" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">{isAr ? 'الطلب' : 'Demand'}</div>
            <div className="text-lg font-bold text-white">84%</div>
          </div>
          <div className="text-center border-x border-white/5">
            <div className="text-xs text-slate-500 mb-1">{isAr ? 'العرض' : 'Supply'}</div>
            <div className="text-lg font-bold text-white">42%</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-1">{isAr ? 'السيولة' : 'Liquidity'}</div>
            <div className="text-lg font-bold text-white">High</div>
          </div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl flex items-start gap-3">
          <Info size={16} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-400 leading-relaxed">
            {isAr 
              ? 'تشير البيانات الحالية إلى زخم شرائي قوي في سوق دبي، مدفوعاً بزيادة الطلب الموسمي واستقرار الأسعار العالمية.'
              : 'Current data indicates strong buying momentum in the Dubai market, driven by increased seasonal demand and global price stability.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketSentiment;
