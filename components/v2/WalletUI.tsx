import React from 'react';
import { motion } from 'motion/react';
import { Plus, ArrowUpRight, ArrowDownLeft, CreditCard, History, ChevronRight, PieChart } from 'lucide-react';
import { useAppContext } from '../../src/context/AppContext';

const WalletUI: React.FC = () => {
  const { userProfile, language, selectedCurrency } = useAppContext();
  const isAr = language === 'ar';

  const assets = [
    { name: isAr ? 'سبائك ذهب (24K)' : 'Gold Bullion (24K)', amount: '120g', value: `${selectedCurrency} 8,400.00`, change: '+2.4%', icon: '🟡', type: 'gold' },
    { name: isAr ? 'عملات فضية' : 'Silver Coins', amount: '500g', value: `${selectedCurrency} 450.00`, change: '-0.5%', icon: '🥈', type: 'silver' },
    { name: isAr ? 'خاتم ألماس' : 'Diamond Ring', amount: '2.5 قيراط', value: `${selectedCurrency} 12,000.00`, change: '+1.2%', icon: '💎', type: 'diamond' },
    { name: isAr ? 'بيتكوين (BTC)' : 'Bitcoin (BTC)', amount: '0.45 BTC', value: `${selectedCurrency} 29,358.00`, change: '+5.7%', icon: '₿', type: 'crypto' },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">المحفظة الذكية</h1>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]"
        >
          <Plus size={24} />
        </motion.button>
      </header>

      {/* Total Balance Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-[2.5rem] p-8 mb-8 border-[#D4AF37]/20 relative overflow-hidden"
      >
        <div className="relative z-10">
          <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">إجمالي الرصيد التقديري</p>
          <h2 className="text-4xl font-bold mb-6">$124,500.00</h2>
          
          <div className="flex gap-4">
            <button className="flex-1 py-4 gold-gradient text-black rounded-xl flex items-center justify-center gap-2 text-sm font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <ArrowUpRight size={18} />
              إيداع
            </button>
            <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-sm font-bold hover:bg-white/10 transition-all">
              <ArrowDownLeft size={18} className="text-red-500" />
              سحب
            </button>
          </div>
        </div>
        
        {/* Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* Asset Distribution Breakdown */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
            <PieChart size={16} className="text-[#D4AF37]" /> توزيع المحفظة
          </h3>
        </div>
        <div className="glass-card rounded-3xl p-6 border-white/5">
          <div className="flex gap-2 h-4 rounded-full overflow-hidden bg-white/5 mb-6">
            <div className="h-full bg-[#D4AF37] w-[60%]" />
            <div className="h-full bg-blue-400 w-[25%]" />
            <div className="h-full bg-orange-500 w-[10%]" />
            <div className="h-full bg-gray-400 w-[5%]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] text-gray-400">ذهب (60%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-[10px] text-gray-400">ألماس (25%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-[10px] text-gray-400">كريبتو (10%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <span className="text-[10px] text-gray-400">فضة (5%)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Assets List */}
      <section className="space-y-4">
        <h3 className="font-bold text-sm text-gray-400 mb-4">أصولك الحالية</h3>
        {assets.map((asset, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-4 flex items-center justify-between border-white/5 hover:border-[#D4AF37]/30 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl">
                {asset.icon}
              </div>
              <div>
                <h4 className="font-bold text-sm">{asset.name}</h4>
                <p className="text-[10px] text-gray-500">{asset.amount}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-sm">{asset.value}</p>
              <p className={`text-[10px] ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {asset.change}
              </p>
            </div>
            <ChevronRight size={16} className="text-gray-700 group-hover:text-[#D4AF37] transition-colors" />
          </motion.div>
        ))}
      </section>

      {/* Recent Transactions */}
      <section className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-sm text-gray-400 flex items-center gap-2">
            <History size={16} />
            العمليات الأخيرة
          </h3>
          <button className="text-xs text-[#D4AF37]">عرض الكل</button>
        </div>
        <div className="glass-card rounded-2xl p-4 border-white/5 divide-y divide-white/5">
          {[
            { type: 'شراء ذهب', date: '24 مارس، 2024', amount: '+$1,200.00', status: 'مكتمل' },
            { type: 'سحب نقدي', date: '22 مارس، 2024', amount: '-$500.00', status: 'مكتمل' },
          ].map((tx, i) => (
            <div key={i} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-bold">{tx.type}</p>
                <p className="text-[10px] text-gray-500">{tx.date}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${tx.amount.startsWith('+') ? 'text-green-500' : 'text-white'}`}>{tx.amount}</p>
                <p className="text-[10px] text-green-500/60">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WalletUI;
