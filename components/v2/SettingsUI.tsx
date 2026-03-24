import React from 'react';
import { motion } from 'motion/react';
import { Settings, User, Bell, Shield, Globe, CreditCard, HelpCircle, LogOut, ChevronRight, Moon, Sun, Info, Zap, Smartphone, Fingerprint, MessageSquare } from 'lucide-react';
import { useAppContext } from '../../src/context/AppContext';

const SettingsUI: React.FC = () => {
  const { userProfile, language, setLanguage, selectedCurrency, setSelectedCurrency } = useAppContext();
  const isAr = language === 'ar';

  const sections = [
    { label: isAr ? 'الحساب والملف الشخصي' : 'Account & Profile', icon: User, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: isAr ? 'التنبيهات والإشعارات' : 'Alerts & Notifications', icon: Bell, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: isAr ? 'الأمان والخصوصية' : 'Security & Privacy', icon: Shield, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: isAr ? 'اللغة والعملة' : 'Language & Currency', icon: Globe, color: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/10' },
    { label: isAr ? 'طرق الدفع والفوترة' : 'Payment & Billing', icon: CreditCard, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">{isAr ? 'الإعدادات الذكية' : 'Smart Settings'}</h1>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">
          <Settings size={22} />
        </div>
      </header>

      {/* Profile Summary Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden flex items-center gap-6"
      >
        <div className="relative z-10 w-20 h-20 rounded-2xl gold-gradient p-[1px]">
          <div className="w-full h-full bg-black rounded-2xl overflow-hidden">
            <img src={userProfile.avatar} alt="Avatar" referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className="relative z-10">
          <h2 className="text-xl font-bold serif">{userProfile.name}</h2>
          <p className="text-xs text-gray-500 mb-2">{userProfile.email}</p>
          <div className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-[10px] font-bold inline-block">
            {isAr ? (userProfile.plan === 'premium' ? 'عضوية ذهبية' : 'عضوية مجانية') : (userProfile.plan === 'premium' ? 'Gold Membership' : 'Free Membership')}
          </div>
        </div>
        
        {/* Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* Security Quick Actions */}
      <section className="space-y-4 mb-8">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <Shield size={16} className="text-green-500" /> {isAr ? 'الأمان البيومتري' : 'Biometric Security'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-4 border-white/5 flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Zap size={20} />
            </div>
            <span className="text-xs font-bold">Face ID</span>
            <div className="w-10 h-5 bg-green-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 border-white/5 flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Shield size={20} />
            </div>
            <span className="text-xs font-bold">OTP (SMS)</span>
            <div className="w-10 h-5 bg-gray-700 rounded-full relative">
              <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Settings Sections */}
      <section className="space-y-4 mb-8">
        <h3 className="font-bold text-sm text-gray-400">{isAr ? 'الإعدادات العامة' : 'General Settings'}</h3>
        {sections.map((section, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-4 flex items-center justify-between border-white/5 hover:border-[#D4AF37]/30 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${section.bg} flex items-center justify-center ${section.color}`}>
                <section.icon size={22} />
              </div>
              <h4 className="font-bold text-sm">{section.label}</h4>
            </div>
            <ChevronRight size={16} className="text-gray-700 group-hover:text-[#D4AF37] transition-colors" />
          </motion.div>
        ))}
      </section>

      {/* Support Section */}
      <section className="space-y-4 mb-8">
        <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
          <HelpCircle size={16} className="text-blue-400" /> {isAr ? 'الدعم والمساعدة' : 'Support & Help'}
        </h3>
        <div className="glass-card rounded-2xl p-6 border-white/5 space-y-4">
          <button className="w-full flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <HelpCircle size={18} className="text-gray-500" />
              <span className="text-sm">{isAr ? 'مركز الأسئلة الشائعة' : 'FAQ Center'}</span>
            </div>
            <ChevronRight size={14} className={isAr ? 'text-gray-700 group-hover:text-white' : 'text-gray-700 group-hover:text-white rotate-180'} />
          </button>
          <div className="h-[1px] w-full bg-white/5" />
          <button className="w-full flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <MessageSquare size={18} className="text-gray-500" />
              <span className="text-sm">{isAr ? 'تحدث مع الدعم المباشر' : 'Live Support'}</span>
            </div>
            <ChevronRight size={14} className={isAr ? 'text-gray-700 group-hover:text-white' : 'text-gray-700 group-hover:text-white rotate-180'} />
          </button>
        </div>
      </section>

      {/* Theme Toggle */}
      <section className="mt-8 flex gap-4">
        <button className="flex-1 glass-card rounded-2xl p-4 border-[#D4AF37]/30 flex items-center justify-center gap-3 text-sm font-bold text-[#D4AF37]">
          <Moon size={20} />
          {isAr ? 'الوضع الليلي' : 'Dark Mode'}
        </button>
        <button className="flex-1 glass-card rounded-2xl p-4 border-white/5 flex items-center justify-center gap-3 text-sm font-bold text-gray-500 hover:text-white transition-all">
          <Sun size={20} />
          {isAr ? 'الوضع النهاري' : 'Light Mode'}
        </button>
      </section>

      {/* Language & Currency Toggle */}
      <section className="mt-4 flex gap-4">
        <button 
          onClick={() => setLanguage(isAr ? 'en' : 'ar')}
          className="flex-1 glass-card rounded-2xl p-4 border-white/5 flex items-center justify-center gap-3 text-sm font-bold text-gray-300 hover:text-[#D4AF37] transition-all"
        >
          <Globe size={20} />
          {isAr ? 'English' : 'العربية'}
        </button>
        <button 
          onClick={() => setSelectedCurrency(selectedCurrency === 'AED' ? 'USD' : 'AED')}
          className="flex-1 glass-card rounded-2xl p-4 border-white/5 flex items-center justify-center gap-3 text-sm font-bold text-gray-300 hover:text-[#D4AF37] transition-all"
        >
          <CreditCard size={20} />
          {selectedCurrency === 'AED' ? 'USD' : 'AED'}
        </button>
      </section>

      {/* Logout Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-12 py-5 bg-red-500/10 border border-red-500/20 text-red-500 font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-red-500/20 transition-all"
      >
        <LogOut size={22} />
        {isAr ? 'تسجيل الخروج' : 'Logout'}
      </motion.button>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          {isAr ? 'إصدار التطبيق: 2.0.4 (بيتا). جميع الحقوق محفوظة لشركة دبي قيراط للاستثمار © 2024.' : 'App Version: 2.0.4 (Beta). All rights reserved to Dubai Karat Investment © 2024.'}
        </p>
      </div>
    </div>
  );
};

export default SettingsUI;
