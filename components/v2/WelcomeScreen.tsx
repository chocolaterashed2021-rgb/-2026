import React from 'react';
import { motion } from 'motion/react';
import { LogIn, UserPlus, User } from 'lucide-react';

interface WelcomeScreenProps {
  onLogin: () => void;
  onSignup: () => void;
  onGuest: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin, onSignup, onGuest }) => {
  return (
    <div className="min-h-screen bg-black relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background with Blur and Skyline */}
      <div className="absolute inset-0 opacity-40 dubai-skyline" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />

      {/* Glass Card Container */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-md glass-card rounded-3xl p-10 relative z-10 border-[#D4AF37]/20"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="w-24 h-24 mx-auto mb-6 rounded-full gold-gradient p-[1px]"
          >
            <div className="w-full h-full bg-black rounded-full flex flex-col items-center justify-center">
              <span className="text-xl font-black gold-text tracking-tighter leading-none">DUBAI</span>
              <span className="text-[10px] font-light text-[#D4AF37] tracking-[0.2em] leading-none mt-1">KARAT</span>
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold mb-3 text-white serif uppercase tracking-wider">
            DUBAI KARAT
          </h1>
          <p className="text-[#D4AF37]/80 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            The Future of Gold Investment
          </p>
          <p className="text-gray-400 text-sm leading-relaxed px-4">
            تداول، تحليل، واستثمار في الذهب والماس بأحدث تقنيات الذكاء الاصطناعي في قلب دبي
          </p>
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogin}
            className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-xl flex items-center justify-center gap-3 transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            <LogIn size={20} />
            تسجيل الدخول
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSignup}
            className="w-full py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all hover:bg-white/10"
          >
            <UserPlus size={20} />
            إنشاء حساب جديد
          </motion.button>

          <div className="flex items-center gap-4 my-6">
            <div className="h-[1px] flex-1 bg-white/10" />
            <span className="text-xs text-gray-500 uppercase tracking-widest">أو</span>
            <div className="h-[1px] flex-1 bg-white/10" />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onGuest}
            className="w-full py-3 text-gray-400 text-sm flex items-center justify-center gap-2 hover:text-[#D4AF37] transition-colors"
          >
            <User size={16} />
            الدخول كزائر
          </motion.button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;
