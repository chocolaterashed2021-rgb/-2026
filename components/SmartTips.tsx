
import React from 'react';
import { Lightbulb, ArrowRight, Sparkles, TrendingUp, ShieldCheck, Coins } from 'lucide-react';
import { Language } from '../types';

interface SmartTipsProps {
  language: Language;
}

const SmartTips: React.FC<SmartTipsProps> = ({ language }) => {
  const isAr = language === 'ar';

  const TIPS = [
    {
      icon: <TrendingUp size={18} />,
      title: { ar: 'وقت الشراء', en: 'Buying Time' },
      desc: { 
        ar: 'السعر حالياً في منطقة استقرار. قد يكون وقتاً جيداً للشراء التدريجي.', 
        en: 'Price is currently in a stability zone. It might be a good time for gradual buying.' 
      },
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10'
    },
    {
      icon: <ShieldCheck size={18} />,
      title: { ar: 'نصيحة أمان', en: 'Safety Tip' },
      desc: { 
        ar: 'تأكد دائماً من الحصول على فاتورة ضريبية رسمية لضمان حقوقك.', 
        en: 'Always ensure you get an official tax invoice to guarantee your rights.' 
      },
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10'
    },
    {
      icon: <Coins size={18} />,
      title: { ar: 'تنوع المحفظة', en: 'Diversification' },
      desc: { 
        ar: 'لا تضع كل استثماراتك في عيار واحد. نوع بين السبائك والمشغولات.', 
        en: 'Don\'t put all your investments in one karat. Diversify between bars and jewelry.' 
      },
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-yellow-500/10 rounded-xl text-yellow-500">
          <Lightbulb size={20} />
        </div>
        <h3 className="font-bold text-white text-sm uppercase tracking-widest">
          {isAr ? 'نصائح ذكية' : 'Smart Tips'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TIPS.map((tip, i) => (
          <div key={i} className="glass-card rounded-3xl p-6 border-white/5 hover:border-white/10 transition-all group">
            <div className={`w-10 h-10 ${tip.bg} ${tip.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              {tip.icon}
            </div>
            <h4 className="font-bold text-white mb-2">{isAr ? tip.title.ar : tip.title.en}</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed mb-4">{isAr ? tip.desc.ar : tip.desc.en}</p>
            <button className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest group-hover:text-amber-500 transition-colors">
              {isAr ? 'اقرأ المزيد' : 'Read More'}
              <ArrowRight size={14} className={isAr ? 'rotate-180' : ''} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartTips;
