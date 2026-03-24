import React from 'react';
import { motion } from 'motion/react';
import { Diamond, ShieldCheck, Sparkles, Camera, BarChart3, Info, Zap } from 'lucide-react';

const DiamondUI: React.FC = () => {
  const diamondSpecs = [
    { label: 'القيراط (Carat)', value: '1.50', icon: '💎', description: 'الوزن الإجمالي للحجر' },
    { label: 'اللون (Color)', value: 'D (عديم اللون)', icon: '🎨', description: 'درجة نقاء اللون' },
    { label: 'النقاء (Clarity)', value: 'VVS1', icon: '👁️', description: 'خلو الحجر من الشوائب' },
    { label: 'القطع (Cut)', value: 'ممتاز (Excellent)', icon: '✂️', description: 'جودة صقل وتشكيل الحجر' },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">نظام تقييم الألماس (4Cs)</h1>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
          <Diamond size={22} />
        </div>
      </header>

      {/* Main Analysis Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-blue-500/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm text-gray-400 font-bold uppercase tracking-widest">القيمة التقديرية الذكية</h3>
            <div className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-bold">AI تقييم</div>
          </div>
          <h2 className="text-5xl font-bold mb-8 text-blue-400">$18,500.00</h2>
          
          <div className="grid grid-cols-1 gap-4">
            {diamondSpecs.map((spec, i) => (
              <div key={i} className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl">
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{spec.label}</h4>
                    <p className="text-[10px] text-gray-500">{spec.description}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-blue-400">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* AI Inspection Section */}
      <section className="space-y-4 mb-8">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <Camera size={16} className="text-blue-400" /> فحص الألماس بالذكاء الاصطناعي
        </h3>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-6 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-bold rounded-3xl flex flex-col items-center justify-center gap-2 shadow-[0_0_30px_rgba(59,130,246,0.4)] border border-white/20"
        >
          <Camera size={32} />
          <span>ابدأ المسح الضوئي (Scan)</span>
          <span className="text-[10px] font-normal opacity-80">استخدم الكاميرا لتحليل الحجر فوراً</span>
        </motion.button>
      </section>

      {/* AI Insights for Diamond */}
      <section className="bg-gradient-to-r from-purple-500/10 to-transparent rounded-2xl p-5 border-l-4 border-purple-500 flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          <Zap size={24} fill="currentColor" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-purple-400">تحليل الذكاء الاصطناعي</h4>
          <p className="text-xs text-gray-300 leading-relaxed">بناءً على المواصفات الحالية، يعتبر هذا الألماس استثماراً ممتازاً نظراً لندرته العالية في السوق العالمي.</p>
        </div>
      </section>

      {/* Certification & Security */}
      <section className="space-y-4">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <ShieldCheck size={16} />
          التوثيق والأمان
        </h3>
        <div className="glass-card rounded-2xl p-6 border-white/5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
            <Sparkles size={28} />
          </div>
          <div>
            <h4 className="text-sm font-bold">شهادة GIA موثقة</h4>
            <p className="text-xs text-gray-500">هذا التقييم يتوافق مع معايير المعهد الأمريكي للأحجار الكريمة.</p>
          </div>
        </div>
      </section>

      {/* Market Trends */}
      <section className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
            <BarChart3 size={16} />
            اتجاهات السوق
          </h3>
          <button className="text-xs text-blue-400">عرض التفاصيل</button>
        </div>
        <div className="glass-card rounded-2xl p-4 border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
              <BarChart3 size={20} />
            </div>
            <div>
              <p className="text-xs font-bold">نمو سنوي</p>
              <p className="text-[10px] text-gray-500">معدل الارتفاع المتوقع</p>
            </div>
          </div>
          <span className="text-lg font-bold text-green-500">+8.5%</span>
        </div>
      </section>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          التقييم الرقمي هو تقدير أولي بناءً على البيانات المدخلة. للحصول على شهادة رسمية، يجب فحص الحجر يدوياً من قبل خبراء معتمدين في دبي.
        </p>
      </div>
    </div>
  );
};

export default DiamondUI;
