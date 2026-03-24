import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Calendar, Target, TrendingUp, ShieldCheck, Plus, Info, ChevronRight, Lock, Crown, ArrowRight } from 'lucide-react';

interface AutoInvestUIProps {
  isPremium?: boolean;
  onUpgrade?: () => void;
}

const AutoInvestUI: React.FC<AutoInvestUIProps> = ({ isPremium = false, onUpgrade }) => {
  const [activePlan, setActivePlan] = useState<string>('gold');

  const plans = [
    { id: 'gold', name: 'خطة الذهب الذكية', icon: '🟡', amount: '$500/شهر', return: '+12%', risk: 'منخفض', period: '12 شهر', color: 'border-[#D4AF37]', bg: 'bg-[#D4AF37]/10' },
    { id: 'silver', name: 'خطة الفضة المتوازنة', icon: '🥈', amount: '$200/شهر', return: '+8%', risk: 'متوسط', period: '6 أشهر', color: 'border-gray-400', bg: 'bg-gray-400/10' },
    { id: 'diamond', name: 'خطة الألماس الفاخرة', icon: '💎', amount: '$2,000/شهر', return: '+15%', risk: 'عالي', period: '24 شهر', color: 'border-blue-400', bg: 'bg-blue-400/10' },
  ];

  if (!isPremium) {
    return (
      <div className="min-h-screen bg-[#05070A] flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-[2rem] gold-gradient flex items-center justify-center text-black mb-8 shadow-[0_0_50px_rgba(212,175,55,0.3)]"
        >
          <Lock size={40} />
        </motion.div>
        
        <h1 className="text-3xl font-bold mb-4 serif gold-text tracking-tight">الاستثمار التلقائي</h1>
        <p className="text-gray-400 text-sm mb-12 max-w-xs leading-relaxed">
          هذه الميزة حصرية لمشتركي الخطة الاحترافية (Pro) و VIP. ابدأ بالاستثمار الذكي اليوم.
        </p>

        <div className="space-y-4 w-full max-w-xs">
          <button 
            onClick={onUpgrade}
            className="w-full py-4 rounded-2xl gold-gradient text-black font-bold flex items-center justify-center gap-2 shadow-xl"
          >
            <Crown size={18} />
            ترقية الحساب الآن
          </button>
          <button 
            onClick={() => window.history.back()}
            className="w-full py-4 rounded-2xl bg-white/5 text-gray-400 font-bold border border-white/10"
          >
            العودة للسوق
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-sm">
          {[
            { icon: Zap, label: 'شراء آلي عند الهبوط' },
            { icon: TrendingUp, label: 'تعظيم الأرباح بالـ AI' },
          ].map((feat, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 text-left">
              <feat.icon size={16} className="text-[#D4AF37] mb-2" />
              <p className="text-[10px] font-bold text-gray-300">{feat.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">الاستثمار التلقائي الذكي</h1>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black"
        >
          <Plus size={24} />
        </motion.button>
      </header>

      {/* Main Auto-Invest Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm text-gray-400 font-bold uppercase tracking-widest">إجمالي المستثمر تلقائياً</h3>
            <div className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-[10px] font-bold flex items-center gap-1">
              <Zap size={10} fill="currentColor" />
              نشط
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-8">$12,450.00</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={14} className="text-gray-500" />
                <span className="text-[10px] text-gray-500 font-bold">العملية القادمة</span>
              </div>
              <p className="text-sm font-bold">1 أبريل، 2024</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Target size={14} className="text-gray-500" />
                <span className="text-[10px] text-gray-500 font-bold">الهدف المحقق</span>
              </div>
              <p className="text-sm font-bold">45%</p>
            </div>
          </div>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* AI Smart Strategy */}
      <section className="bg-gradient-to-r from-green-500/10 to-transparent rounded-2xl p-5 border-l-4 border-green-500 flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]">
          <TrendingUp size={24} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-green-400">استراتيجية AI نشطة</h4>
          <p className="text-xs text-gray-300 leading-relaxed">نقوم حالياً بشراء الذهب عند كل هبوط بنسبة 2% لتعظيم أرباحك على المدى الطويل.</p>
        </div>
      </section>

      {/* Plans List */}
      <section className="space-y-4">
        <h3 className="font-bold text-sm text-gray-400 mb-4">خططك الاستثمارية</h3>
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setActivePlan(plan.id)}
            className={`glass-card rounded-3xl p-6 flex flex-col gap-4 border-2 transition-all cursor-pointer group ${activePlan === plan.id ? plan.color + ' ' + plan.bg : 'border-white/5 hover:border-white/20'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                  {plan.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{plan.name}</h4>
                  <p className="text-[10px] text-gray-500">{plan.amount}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm text-green-500">{plan.return}</p>
                <p className="text-[10px] text-gray-500">عائد سنوي</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-gray-500" />
                <span className="text-[10px] text-gray-400">مستوى المخاطرة:</span>
                <span className={`text-[10px] font-bold ${plan.risk === 'منخفض' ? 'text-green-500' : plan.risk === 'متوسط' ? 'text-amber-500' : 'text-rose-500'}`}>{plan.risk}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-gray-500" />
                <span className="text-[10px] text-gray-400">مدة الاستثمار:</span>
                <span className="text-[10px] font-bold text-white">{plan.period}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Security Badge */}
      <div className="mt-8 p-6 glass-card rounded-3xl border-white/5 flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h4 className="font-bold text-sm">استثمار آمن ومحمي</h4>
          <p className="text-xs text-gray-500 mt-1">جميع استثماراتك التلقائية مؤمنة ومدعومة بأصول حقيقية في خزائن دبي.</p>
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          يمكنك تعديل أو إيقاف خطة الاستثمار التلقائي في أي وقت دون أي رسوم إضافية. يتم تنفيذ العمليات بناءً على أفضل سعر متوفر في السوق.
        </p>
      </div>
    </div>
  );
};

export default AutoInvestUI;
