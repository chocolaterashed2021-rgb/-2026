import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onBack }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const InputField = ({ icon: Icon, placeholder, type, name }: any) => (
    <div className="relative mb-4">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 ${focusedField === name ? 'text-[#D4AF37]' : 'text-gray-500'}`}>
        <Icon size={20} />
      </div>
      <input
        type={type}
        placeholder={placeholder}
        onFocus={() => setFocusedField(name)}
        onBlur={() => setFocusedField(null)}
        className={`w-full bg-black/40 border-2 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all duration-300 ${focusedField === name ? 'border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]' : 'border-white/10'}`}
      />
      {name === 'password' && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-black relative flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 opacity-30 dubai-skyline" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10 border-[#D4AF37]/20"
      >
        <button onClick={onBack} className="absolute top-6 left-6 text-gray-500 hover:text-[#D4AF37] transition-colors">
          <ArrowRight className="rotate-180" size={24} />
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white serif mb-2">مرحباً بك مجدداً</h2>
          <p className="text-gray-400 text-sm">أدخل بياناتك للوصول إلى محفظتك الذهبية</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }} className="space-y-4">
          <InputField icon={User} placeholder="اسم المستخدم" type="text" name="username" />
          <InputField icon={Mail} placeholder="البريد الإلكتروني" type="email" name="email" />
          <InputField icon={Phone} placeholder="رقم الهاتف" type="tel" name="phone" />
          <InputField icon={Lock} placeholder="كلمة المرور" type={showPassword ? "text" : "password"} name="password" />

          <div className="flex justify-end mb-6">
            <button type="button" className="text-xs text-[#D4AF37] hover:underline">نسيت كلمة المرور؟</button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 gold-gradient text-black font-bold rounded-xl flex items-center justify-center gap-3 transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            دخول آمن
            <ArrowRight size={20} />
          </motion.button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          ليس لديك حساب؟ <button className="text-[#D4AF37] font-bold hover:underline">سجل الآن</button>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginScreen;
