import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, Wallet, MessageSquare, Newspaper, Settings, 
  Calculator, Diamond, Zap, Users, Bell, Globe, Search, 
  Menu, X, ChevronDown, Languages, Crown 
} from 'lucide-react';
import Dashboard from './Dashboard';
import WalletUI from './WalletUI';
import CalculatorUI from './CalculatorUI';
import DiamondUI from './DiamondUI';
import AutoInvestUI from './AutoInvestUI';
import ChartsUI from './ChartsUI';
import NewsUI from './NewsUI';
import CommunityUI from './CommunityUI';
import SettingsUI from './SettingsUI';
import AdvisorUI from './AdvisorUI';
import ZakatCalculatorUI from './ZakatCalculatorUI';
import PriceAlertsUI from './PriceAlertsUI';
import SubscriptionUI from './SubscriptionUI';
import MarketAnalysis from '../MarketAnalysis';
import { LANGUAGES } from '../../src/constants';
import { useAppContext } from '../../src/context/AppContext';

const MainLayout: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    language, 
    setLanguage, 
    userProfile, 
    setIsLiveConsultationOpen,
    isAnalysisOpen
  } = useAppContext();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLangSelector, setShowLangSelector] = useState(false);
  
  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];
  const userTier = userProfile.tier.toLowerCase();

  const onStartConsultation = () => setIsLiveConsultationOpen(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('success')) {
      // In a real app, you'd fetch the updated user data from the server
      // For this demo, we'll just show a success message
      alert('تم تفعيل اشتراكك بنجاح! شكراً لانضمامك إلى دبي قيراط.');
      // Clear the URL params
      window.history.replaceState({}, '', window.location.pathname);
    } else if (params.get('canceled')) {
      alert('تم إلغاء عملية الدفع. يمكنك المحاولة مرة أخرى في أي وقت.');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const navItems = [
    { id: 'dashboard', icon: BarChart3, label: language === 'ar' ? 'السوق' : 'Market' },
    { id: 'wallet', icon: Wallet, label: language === 'ar' ? 'المحفظة' : 'Wallet' },
    { id: 'advisor', icon: MessageSquare, label: language === 'ar' ? 'المستشار' : 'Advisor' },
    { id: 'news', icon: Newspaper, label: language === 'ar' ? 'الأخبار' : 'News' },
    { id: 'settings', icon: Settings, label: language === 'ar' ? 'الإعدادات' : 'Settings' },
  ];

  const renderContent = () => {
    const isPro = userTier === 'pro' || userTier === 'vip';
    const isBasic = userTier === 'basic' || isPro;

    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={setActiveTab} />;
      case 'wallet': return <WalletUI />;
      case 'calculator': return <CalculatorUI />;
      case 'zakat': return <ZakatCalculatorUI />;
      case 'alerts': return <PriceAlertsUI />;
      case 'diamond': return <DiamondUI />;
      case 'autoinvest': return <AutoInvestUI isPremium={isPro} onUpgrade={() => setActiveTab('subscription')} />;
      case 'charts': return <ChartsUI />;
      case 'news': return <NewsUI />;
      case 'community': return <CommunityUI />;
      case 'settings': return <SettingsUI />;
      case 'subscription': return <SubscriptionUI onClose={() => setActiveTab('dashboard')} onSelectPlan={setUserTier} />;
      case 'advisor': return <AdvisorUI onStartConsultation={onStartConsultation} />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-white overflow-x-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#05070A]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Menu size={20} className="text-[#D4AF37]" />
          </button>
          <h1 className="text-xl font-bold serif gold-text tracking-tighter">DUBAI KARAT</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowLangSelector(!showLangSelector)}
              className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <span className="text-xs font-bold">{currentLang.flag}</span>
              <ChevronDown size={14} className={`text-gray-500 transition-transform ${showLangSelector ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showLangSelector && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-40 bg-[#0A0C10] border border-white/10 rounded-2xl p-2 shadow-2xl z-[60]"
                >
                    {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setShowLangSelector(false);
                      }}
                      className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors group"
                    >
                      <span className="text-xs font-bold group-hover:text-[#D4AF37]">{lang.name}</span>
                      <span className="text-sm">{lang.flag}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
            <Search size={18} className="text-gray-400" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-80 bg-[#0A0C10] border-l border-white/5 p-8"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-bold serif gold-text tracking-tighter">{language === 'ar' ? 'القائمة' : 'Menu'}</h2>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-black font-bold">
                    {userProfile.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{userProfile.name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] text-gray-500">{userProfile.email}</p>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                        userTier === 'vip' ? 'bg-blue-500/20 text-blue-400' :
                        userTier === 'pro' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' :
                        userTier === 'basic' ? 'bg-slate-500/20 text-slate-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {userTier}
                      </span>
                    </div>
                  </div>
                </div>

                <nav className="space-y-2">
                  {[
                    { icon: Users, label: language === 'ar' ? 'الملف الشخصي' : 'Profile' },
                    { icon: Crown, label: language === 'ar' ? 'خطط الاشتراك' : 'Subscription Plans', id: 'subscription', color: 'text-[#D4AF37]' },
                    { icon: Settings, label: language === 'ar' ? 'الإعدادات' : 'Settings', id: 'settings' },
                    { icon: Globe, label: language === 'ar' ? 'الأسواق العالمية' : 'Global Markets' },
                    { icon: Zap, label: language === 'ar' ? 'تسجيل الخروج' : 'Logout', color: 'text-red-500' },
                  ].map((item, i) => (
                    <button 
                      key={i}
                      onClick={() => {
                        if (item.id) setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group ${item.color || 'text-gray-300'}`}
                    >
                      <item.icon size={20} className="group-hover:text-[#D4AF37] transition-colors" />
                      <span className="text-sm font-bold">{item.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Floating Action Bar */}
      <div className={`fixed bottom-24 ${language === 'ar' ? 'right-6' : 'left-6'} flex flex-col gap-3 z-[100]`}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('alerts')}
          className="w-12 h-12 rounded-full bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)] flex items-center justify-center"
          title={language === 'ar' ? 'تنبيهات الأسعار' : 'Price Alerts'}
        >
          <Bell size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('zakat')}
          className="w-12 h-12 rounded-full bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center justify-center"
          title={language === 'ar' ? 'حاسبة الزكاة' : 'Zakat Calculator'}
        >
          <Zap size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('calculator')}
          className="w-12 h-12 rounded-full bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center"
          title={language === 'ar' ? 'حاسبة الذهب' : 'Gold Calculator'}
        >
          <Calculator size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('diamond')}
          className="w-12 h-12 rounded-full bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)] flex items-center justify-center"
          title={language === 'ar' ? 'حاسبة الألماس' : 'Diamond Calculator'}
        >
          <Diamond size={20} />
        </motion.button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-[#05070A]/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-4 z-[100]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === item.id ? 'text-[#D4AF37]' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <item.icon size={22} />
            <span className="text-[10px] font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div
                layoutId="nav-active-v2"
                className="w-1 h-1 rounded-full bg-[#D4AF37] mt-1"
              />
            )}
          </button>
        ))}
      </nav>

      {isAnalysisOpen && <MarketAnalysis />}
    </div>
  );
};

export default MainLayout;
