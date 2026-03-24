import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Star, Zap, Shield, Crown, ArrowLeft, CreditCard } from 'lucide-react';
import { SUBSCRIPTION_PLANS, CURRENCY } from '../../src/constants';

interface SubscriptionUIProps {
  onClose?: () => void;
  onSelectPlan?: (planId: string) => void;
}

const SubscriptionUI: React.FC<SubscriptionUIProps> = ({ onClose, onSelectPlan }) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');
  const [isAnnual, setIsAnnual] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (selectedPlan === 'free') {
      onSelectPlan?.('free');
      onClose?.();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: selectedPlan,
          userId: 'demo_user_123', // In a real app, this would be the logged-in user's ID
        }),
      });

      if (!response.ok) {
        throw new Error('فشل في إنشاء جلسة الدفع');
      }

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('❌ Subscription Error:', error);
      alert('حدث خطأ أثناء معالجة طلب الاشتراك. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-white p-6 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold serif gold-text">خطط الاشتراك</h2>
        <div className="w-10" />
      </div>

      {/* Hero Section */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-4"
        >
          <Crown className="text-[#D4AF37]" size={32} />
        </motion.div>
        <h1 className="text-3xl font-bold mb-3 tracking-tight">ارتقِ بتجربتك الاستثمارية</h1>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">اختر الخطة التي تناسب أهدافك المالية واستفد من قوة الذكاء الاصطناعي</p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center mb-12">
        <div className="bg-white/5 p-1 rounded-2xl border border-white/10 flex gap-1">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${!isAnnual ? 'bg-[#D4AF37] text-black' : 'text-gray-400'}`}
          >
            شهري
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${isAnnual ? 'bg-[#D4AF37] text-black' : 'text-gray-400'}`}
          >
            سنوي (وفر 20%)
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="space-y-6">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <motion.div
            key={plan.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedPlan(plan.id)}
            className={`relative p-6 rounded-[2.5rem] border-2 transition-all cursor-pointer ${
              selectedPlan === plan.id 
                ? 'bg-white/5 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.1)]' 
                : 'bg-white/5 border-white/5'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 right-8 px-4 py-1 rounded-full bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest">
                الأكثر طلباً
              </div>
            )}

            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{plan.icon}</span>
                <div>
                  <h3 className={`text-xl font-bold ${plan.color}`}>{plan.name}</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">خطة {plan.id}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">
                    {isAnnual ? Math.floor(parseInt(plan.price) * 0.8 * 12) : plan.price}
                  </span>
                  <span className="text-[10px] text-gray-500 font-bold">{CURRENCY}</span>
                </div>
                <p className="text-[10px] text-gray-500">لكل {isAnnual ? 'سنة' : plan.period}</p>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Check size={12} className="text-emerald-500" />
                  </div>
                  <span className="text-xs text-gray-300">{feature}</span>
                </div>
              ))}
              {plan.notIncluded?.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 opacity-40">
                  <div className="w-5 h-5 rounded-full bg-rose-500/10 flex items-center justify-center">
                    <X size={12} className="text-rose-500" />
                  </div>
                  <span className="text-xs text-gray-500 line-through">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubscribe}
              disabled={loading}
              className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                selectedPlan === plan.id
                  ? 'gold-gradient text-black shadow-lg'
                  : 'bg-white/5 text-white hover:bg-white/10'
              } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {selectedPlan === plan.id && <CreditCard size={18} />}
                  {plan.price === '0' ? 'ابدأ مجاناً' : 'اشترك الآن'}
                </>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="mt-12 grid grid-cols-3 gap-4 text-center">
        {[
          { icon: Shield, label: 'دفع آمن' },
          { icon: Zap, label: 'تفعيل فوري' },
          { icon: Star, label: 'دعم 24/7' },
        ].map((badge, i) => (
          <div key={i} className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-white/5 mx-auto flex items-center justify-center text-gray-400">
              <badge.icon size={18} />
            </div>
            <p className="text-[10px] font-bold text-gray-500">{badge.label}</p>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <p className="mt-12 text-center text-[10px] text-gray-600 leading-relaxed">
        بالاشتراك، أنت توافق على شروط الخدمة وسياسة الخصوصية. يمكنك إلغاء الاشتراك في أي وقت من إعدادات الحساب.
      </p>
    </div>
  );
};

export default SubscriptionUI;
