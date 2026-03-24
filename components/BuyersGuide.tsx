
import React from 'react';
import { ShieldCheck, Search, FileText, Store, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface BuyersGuideProps {
  language: Language;
}

const BuyersGuide: React.FC<BuyersGuideProps> = ({ language }) => {
  const isAr = language === 'ar';

  const STEPS = [
    {
      icon: <Search className="text-amber-500" />,
      title: { ar: 'تحقق من الختم', en: 'Check the Hallmark' },
      desc: { 
        ar: 'ابحث عن ختم العيار الرسمي (مثل 750 لعيار 18). في دبي، الختم إلزامي ومراقب بدقة.', 
        en: 'Look for the official hallmark (e.g., 750 for 18K). In Dubai, hallmarking is mandatory and strictly monitored.' 
      }
    },
    {
      icon: <FileText className="text-amber-500" />,
      title: { ar: 'اطلب الفاتورة', en: 'Request an Invoice' },
      desc: { 
        ar: 'تأكد من أن الفاتورة توضح الوزن، العيار، وسعر الذهب المنفصل عن المصنعية.', 
        en: 'Ensure the invoice specifies the weight, karat, and gold price separate from labor fees.' 
      }
    },
    {
      icon: <ShieldCheck className="text-amber-500" />,
      title: { ar: 'شهادة الأحجار', en: 'Stone Certification' },
      desc: { 
        ar: 'إذا كانت القطعة تحتوي على ألماس، اطلب شهادة GIA أو IGI المعتمدة.', 
        en: 'If the piece contains diamonds, request a certified GIA or IGI certificate.' 
      }
    },
    {
      icon: <Store className="text-amber-500" />,
      title: { ar: 'الشراء من المتاجر المرخصة', en: 'Buy from Licensed Stores' },
      desc: { 
        ar: 'اشترِ دائماً من محلات الذهب المعروفة في سوق الذهب أو المراكز التجارية الكبرى.', 
        en: 'Always buy from established gold shops in the Gold Souk or major malls.' 
      }
    }
  ];

  return (
    <div className="glass-card rounded-[2.5rem] p-8 border border-white/5">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold serif text-white">
            {isAr ? 'دليل المشتري الذكي' : 'Smart Buyer\'s Guide'}
          </h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            {isAr ? 'كيف تشتري الذهب بأمان في دبي' : 'How to buy gold safely in Dubai'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STEPS.map((step, i) => (
          <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all">
            <div className="shrink-0 w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
              {step.icon}
            </div>
            <div>
              <h4 className="font-bold text-white text-sm mb-1">{isAr ? step.title.ar : step.title.en}</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">{isAr ? step.desc.ar : step.desc.en}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-rose-500/5 rounded-2xl border border-rose-500/10 flex items-center gap-3">
        <AlertTriangle size={18} className="text-rose-500 shrink-0" />
        <p className="text-[10px] text-rose-500 font-bold">
          {isAr 
            ? 'تنبيه: تجنب شراء الذهب من الباعة المتجولين في الشوارع مهما كان العرض مغرياً.' 
            : 'Warning: Avoid buying gold from street hawkers no matter how tempting the offer.'}
        </p>
      </div>
    </div>
  );
};

export default BuyersGuide;
