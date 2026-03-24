import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, Coins, Wallet, Landmark, Diamond, Info, 
  AlertCircle, CheckCircle2, Zap, Bot, Bell, FileText, 
  Share2, Download, QrCode, Heart, CreditCard, RefreshCw,
  Globe, ChevronRight, ExternalLink
} from 'lucide-react';
import { useAppContext } from '../../src/context/AppContext';

const ZakatCalculatorUI: React.FC = () => {
  const { marketData, language, selectedCurrency: currency, userProfile } = useAppContext();
  const isAr = language === 'ar';

  // State for different assets
  const [goldWeight, setGoldWeight] = useState<string>('0');
  const [silverWeight, setSilverWeight] = useState<string>('0');
  const [bankBalance, setBankBalance] = useState<string>('0');
  const [appWallet, setAppWallet] = useState<string>(userProfile.wallet.cash.toString());
  const [cryptoValue, setCryptoValue] = useState<string>('0');
  const [diamondValue, setDiamondValue] = useState<string>('0');
  const [includeDiamonds, setIncludeDiamonds] = useState<boolean>(false);
  const [autoSyncWallet, setAutoSyncWallet] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [annualReminder, setAnnualReminder] = useState<boolean>(true);

  // Constants
  const ZAKAT_RATE = 0.025;
  const GOLD_NISAB = 85; // 85g of 24K
  const SILVER_NISAB = 595; // 595g

  const handleAutoSync = (enabled: boolean) => {
    setAutoSyncWallet(enabled);
    if (enabled) {
      setGoldWeight(userProfile.wallet.gold.toString());
      setSilverWeight(userProfile.wallet.silver.toString());
      setAppWallet(userProfile.wallet.cash.toString());
      setCryptoValue(userProfile.wallet.crypto.toString());
      setDiamondValue('0'); // Diamonds not in mock wallet yet
      setIncludeDiamonds(false);
    }
  };

  // Calculations
  const calculations = useMemo(() => {
    const goldPrice = marketData?.['24K']?.price || 0;
    const silverPrice = marketData?.['SILVER']?.price || 0;

    const gWeight = parseFloat(goldWeight) || 0;
    const sWeight = parseFloat(silverWeight) || 0;
    const bank = parseFloat(bankBalance) || 0;
    const wallet = parseFloat(appWallet) || 0;
    const crypto = parseFloat(cryptoValue) || 0;
    const diamonds = includeDiamonds ? (parseFloat(diamondValue) || 0) : 0;

    const goldValue = gWeight * goldPrice;
    const silverValue = sWeight * silverPrice;
    const totalWealth = goldValue + silverValue + bank + wallet + crypto + diamonds;

    // Nisab Checks
    const isGoldEligible = gWeight >= GOLD_NISAB;
    const isSilverEligible = sWeight >= SILVER_NISAB;
    
    const cashNisabValue = GOLD_NISAB * goldPrice;
    const isCashEligible = (bank + wallet + crypto + diamonds) >= cashNisabValue;

    const goldZakat = isGoldEligible ? goldValue * ZAKAT_RATE : 0;
    const silverZakat = isSilverEligible ? silverValue * ZAKAT_RATE : 0;
    const cashZakat = isCashEligible ? (bank + wallet + crypto + diamonds) * ZAKAT_RATE : 0;

    const totalZakat = goldZakat + silverZakat + cashZakat;

    return {
      goldValue,
      silverValue,
      totalWealth,
      goldZakat,
      silverZakat,
      cashZakat,
      totalZakat,
      isGoldEligible,
      isSilverEligible,
      isCashEligible,
      cashNisabValue,
      isNisabReached: isGoldEligible || isSilverEligible || isCashEligible
    };
  }, [goldWeight, silverWeight, bankBalance, appWallet, cryptoValue, diamondValue, includeDiamonds]);

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold serif gold-text">🤖 {isAr ? 'مستشار الزكاة الذكي' : 'AI Zakat Advisor'}</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">{isAr ? 'مستشارك الذكي للزكاة والبركة' : 'Your Smart Advisor for Zakat & Blessing'}</p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setAnnualReminder(!annualReminder)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${annualReminder ? 'gold-gradient text-black' : 'bg-white/5 text-gray-500'}`}
          >
            <Bell size={20} />
          </motion.button>
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37]">
            <Calculator size={22} />
          </div>
        </div>
      </header>

      {/* AI Smart Advisor Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
              <Bot size={28} />
            </div>
            <div>
              <h3 className="font-bold text-lg">{isAr ? 'تحليل المستشار الذكي' : 'AI Advisor Analysis'}</h3>
              <p className="text-xs text-gray-400">{isAr ? 'بناءً على أسعار الذهب والفضة اللحظية' : 'Based on real-time gold & silver prices'}</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {calculations.isNisabReached ? (
              <div className="flex items-start gap-3 bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20">
                <CheckCircle2 className="text-emerald-500 mt-1 shrink-0" size={20} />
                <div>
                  <p className="text-emerald-500 font-bold text-sm">{isAr ? '✔ بلغ مالك النصاب — الزكاة واجبة الآن' : '✔ Your wealth reached Nisab — Zakat is due now'}</p>
                  <p className="text-[10px] text-emerald-500/70 mt-1">{isAr ? 'إجمالي ثروتك الخاضعة للزكاة' : 'Total taxable wealth'}: {calculations.totalWealth.toLocaleString()} {currency}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 bg-blue-500/10 p-4 rounded-2xl border border-blue-500/20">
                <Info className="text-blue-400 mt-1 shrink-0" size={20} />
                <div>
                  <p className="text-blue-400 font-bold text-sm">{isAr ? 'لم يبلغ مالك النصاب بعد' : 'Nisab not reached yet'}</p>
                  <p className="text-[10px] text-blue-400/70 mt-1">{isAr ? 'النصاب الحالي المطلوب' : 'Current required Nisab'}: {calculations.cashNisabValue.toLocaleString()} {currency}</p>
                </div>
              </div>
            )}

            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <p className="text-xs text-gray-300 leading-relaxed italic">
                {isAr ? '"نصيحة: الزكاة تطهر المال وتزيد البركة. يمكنك تقسيم مبلغ الزكاة على دفعات شهرية إذا كان ذلك أيسر لك."' : '"Tip: Zakat purifies wealth and increases blessing. You can split the Zakat amount into monthly installments if that is easier for you."'}
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">{isAr ? 'الزكاة المستحقة' : 'Zakat Due'}</h3>
            <h2 className="text-5xl font-bold mb-6 text-[#D4AF37]">
              {calculations.totalZakat.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-xl ml-2">{currency}</span>
            </h2>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setShowCertificate(true)}
                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/10 transition-all"
              >
                <FileText size={16} />
                {isAr ? 'إصدار شهادة' : 'Issue Certificate'}
              </button>
              <button className="flex-1 py-4 gold-gradient text-black rounded-xl flex items-center justify-center gap-2 text-xs font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                <Heart size={16} />
                {isAr ? 'تبرع الآن' : 'Donate Now'}
              </button>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      </motion.div>

      {/* Wallet Integration Toggle */}
      <section className="mb-8">
        <div className="glass-card rounded-3xl p-6 border-[#D4AF37]/30 bg-[#D4AF37]/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37] flex items-center justify-center text-black">
              <RefreshCw size={24} className={autoSyncWallet ? 'animate-spin-slow' : ''} />
            </div>
            <div>
              <h3 className="font-bold text-sm">{isAr ? 'ربط تلقائي مع المحفظة' : 'Auto-Sync with Wallet'}</h3>
              <p className="text-[10px] text-gray-500">{isAr ? 'حساب الزكاة تلقائياً من أصولك الحالية' : 'Calculate Zakat automatically from your assets'}</p>
            </div>
          </div>
          <button
            onClick={() => handleAutoSync(!autoSyncWallet)}
            className={`w-12 h-6 rounded-full transition-all relative ${autoSyncWallet ? 'bg-[#D4AF37]' : 'bg-white/10'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoSyncWallet ? 'right-1' : 'left-1'}`} />
          </button>
        </div>
      </section>

      {/* Input Sections */}
      <div className="space-y-6">
        {/* Gold & Silver */}
        <section className="glass-card rounded-3xl p-6 border-white/5">
          <h3 className="text-sm font-bold text-gray-400 mb-6 flex items-center gap-2">
            <Coins size={18} className="text-[#D4AF37]" />
            {isAr ? 'المعادن الثمينة' : 'Precious Metals'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs text-gray-500 font-bold flex justify-between">
                <span>{isAr ? 'الذهب (جرام 24K)' : 'Gold (24K Gram)'}</span>
                <span className={calculations.isGoldEligible ? 'text-emerald-500' : 'text-gray-600'}>
                  {isAr ? 'النصاب' : 'Nisab'}: {GOLD_NISAB}g
                </span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={goldWeight}
                  onChange={(e) => setGoldWeight(e.target.value)}
                  disabled={autoSyncWallet}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all disabled:opacity-50"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">g</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs text-gray-500 font-bold flex justify-between">
                <span>{isAr ? 'الفضة (جرام)' : 'Silver (Gram)'}</span>
                <span className={calculations.isSilverEligible ? 'text-emerald-500' : 'text-gray-600'}>
                  {isAr ? 'النصاب' : 'Nisab'}: {SILVER_NISAB}g
                </span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={silverWeight}
                  onChange={(e) => setSilverWeight(e.target.value)}
                  disabled={autoSyncWallet}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all disabled:opacity-50"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">g</span>
              </div>
            </div>
          </div>
        </section>

        {/* Cash & Crypto */}
        <section className="glass-card rounded-3xl p-6 border-white/5">
          <h3 className="text-sm font-bold text-gray-400 mb-6 flex items-center gap-2">
            <Wallet size={18} className="text-blue-400" />
            {isAr ? 'النقد والعملات الرقمية' : 'Cash & Crypto'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs text-gray-500 font-bold">{isAr ? 'الرصيد البنكي' : 'Bank Balance'}</label>
              <div className="relative">
                <input
                  type="number"
                  value={bankBalance}
                  onChange={(e) => setBankBalance(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">{currency}</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs text-gray-500 font-bold">{isAr ? 'محفظة التطبيق' : 'App Wallet'}</label>
              <div className="relative">
                <input
                  type="number"
                  value={appWallet}
                  onChange={(e) => setAppWallet(e.target.value)}
                  disabled={autoSyncWallet}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all disabled:opacity-50"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">{currency}</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs text-gray-500 font-bold">{isAr ? 'العملات الرقمية (Crypto)' : 'Crypto Value'}</label>
              <div className="relative">
                <input
                  type="number"
                  value={cryptoValue}
                  onChange={(e) => setCryptoValue(e.target.value)}
                  disabled={autoSyncWallet}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-xl font-bold focus:border-[#D4AF37] outline-none transition-all disabled:opacity-50"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">{currency}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Charity & Installments */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-3xl p-6 border-white/5">
            <h3 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
              <Landmark size={18} className="text-emerald-400" />
              {isAr ? 'جهات خيرية معتمدة' : 'Certified Charities'}
            </h3>
            <div className="space-y-3">
              {[
                { name: isAr ? 'الهلال الأحمر الإماراتي' : 'Emirates Red Crescent', link: 'https://www.rcuae.ae' },
                { name: isAr ? 'مؤسسة دبي للعطاء' : 'Dubai Cares', link: 'https://www.dubaicares.ae' },
                { name: isAr ? 'جمعية الشارقة الخيرية' : 'Sharjah Charity International', link: 'https://shjcharity.org.ae' }
              ].map((charity, i) => (
                <a 
                  key={i} 
                  href={charity.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all group"
                >
                  <span className="text-xs font-bold">{charity.name}</span>
                  <ExternalLink size={14} className="text-gray-500 group-hover:text-[#D4AF37]" />
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border-white/5">
            <h3 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
              <CreditCard size={18} className="text-orange-400" />
              {isAr ? 'تقسيم الزكاة (دفعات)' : 'Zakat Installments'}
            </h3>
            <div className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-2xl">
              <p className="text-[10px] text-gray-400 mb-3">{isAr ? `يمكنك تقسيم مبلغ ${calculations.totalZakat.toLocaleString()} ${currency} على دفعات شهرية:` : `You can split the amount of ${calculations.totalZakat.toLocaleString()} ${currency} into monthly installments:`}</p>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-xs font-bold">{isAr ? '3 أشهر' : '3 Months'}</span>
                <span className="text-xs text-[#D4AF37]">{(calculations.totalZakat / 3).toLocaleString()} / {isAr ? 'شهر' : 'Month'}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs font-bold">{isAr ? '6 أشهر' : '6 Months'}</span>
                <span className="text-xs text-[#D4AF37]">{(calculations.totalZakat / 6).toLocaleString()} / {isAr ? 'شهر' : 'Month'}</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCertificate(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-[#0A0C10] border border-[#D4AF37]/30 rounded-[2.5rem] p-8 overflow-hidden"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-full gold-gradient mx-auto flex items-center justify-center text-black mb-4 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                  <QrCode size={40} />
                </div>
                <h2 className="text-2xl font-bold serif gold-text">{isAr ? 'شهادة إخراج الزكاة' : 'Zakat Certificate'}</h2>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{isAr ? 'توثيق شرعي ومالي' : 'Sharia & Financial Documentation'}</p>
              </div>

              <div className="space-y-4 mb-8 bg-white/5 p-6 rounded-3xl border border-white/10">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-gray-500">{isAr ? 'المبلغ الإجمالي' : 'Total Amount'}</span>
                  <span className="text-sm font-bold text-[#D4AF37]">{calculations.totalZakat.toLocaleString()} {currency}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-gray-500">{isAr ? 'التاريخ' : 'Date'}</span>
                  <span className="text-sm font-bold">{new Date().toLocaleDateString(isAr ? 'ar-AE' : 'en-US')}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-gray-500">{isAr ? 'رقم المرجع' : 'Reference Number'}</span>
                  <span className="text-sm font-bold font-mono">ZK-2026-8842</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-xs font-bold hover:bg-white/10 transition-all">
                  <Download size={16} />
                  {isAr ? 'تحميل PDF' : 'Download PDF'}
                </button>
                <button className="flex-1 py-4 gold-gradient text-black rounded-xl flex items-center justify-center gap-2 text-xs font-bold">
                  <Share2 size={16} />
                  {isAr ? 'مشاركة' : 'Share'}
                </button>
              </div>

              <button 
                onClick={() => setShowCertificate(false)}
                className="w-full mt-4 py-2 text-xs text-gray-500 hover:text-white transition-colors"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>

              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Disclaimer */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <AlertCircle size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          {isAr ? 'هذه الحاسبة هي أداة تقديرية فقط. ننصح دائماً باستشارة أهل العلم والفتوى في الحالات المعقدة أو للتأكد من الأحكام الشرعية الدقيقة.' : 'This calculator is an estimation tool only. We always advise consulting people of knowledge and fatwa in complex cases or to confirm precise Sharia rulings.'}
        </p>
      </div>
    </div>
  );
};

export default ZakatCalculatorUI;
