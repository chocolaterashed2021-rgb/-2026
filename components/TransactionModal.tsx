
import React, { useState, useMemo } from 'react';
import { X, ShoppingCart, Landmark, ArrowRight, CheckCircle2, AlertCircle, Coins, Scale, Wallet } from 'lucide-react';
import { Language, Currency } from '../types';
import { useAppSounds } from '../hooks/useAppSounds';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'buy' | 'sell';
  assetName: string;
  currentPrice: number;
  language: Language;
  currency?: Currency;
  onConfirm: (quantity: number, total: number) => void;
}

const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  onClose,
  type,
  assetName,
  currentPrice,
  language,
  currency = 'AED',
  onConfirm
}) => {
  const { playClick, playSuccess } = useAppSounds();
  const [quantity, setQuantity] = useState<string>('1');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const total = useMemo(() => {
    const q = parseFloat(quantity) || 0;
    return q * currentPrice;
  }, [quantity, currentPrice]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setIsProcessing(true);
    playClick();
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      playSuccess();
      onConfirm(parseFloat(quantity), total);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setQuantity('1');
      }, 2000);
    }, 1500);
  };

  const t = {
    buy: language === 'ar' ? 'شراء' : 'Buy',
    sell: language === 'ar' ? 'بيع' : 'Sell',
    confirm: language === 'ar' ? 'تأكيد العملية' : 'Confirm Transaction',
    quantity: language === 'ar' ? 'الكمية (جرام)' : 'Quantity (grams)',
    price: language === 'ar' ? 'السعر الحالي' : 'Current Price',
    total: language === 'ar' ? 'الإجمالي' : 'Total',
    processing: language === 'ar' ? 'جاري التنفيذ...' : 'Processing...',
    success: language === 'ar' ? 'تمت العملية بنجاح!' : 'Transaction Successful!',
    balance: language === 'ar' ? 'الرصيد المتوفر' : 'Available Balance',
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="glass-card w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden relative border-amber-500/20">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full -mr-24 -mt-24 blur-3xl" />
        
        {/* Header */}
        <div className={`p-8 flex justify-between items-center border-b border-amber-500/10 relative z-10 ${type === 'buy' ? 'bg-amber-500/5' : 'bg-slate-800/20'}`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl shadow-lg ${type === 'buy' ? 'gold-gradient text-slate-950' : 'bg-slate-100 text-slate-950'}`}>
              {type === 'buy' ? <ShoppingCart size={24} /> : <Landmark size={24} />}
            </div>
            <div>
              <h3 className="font-bold text-xl serif tracking-tight">{t[type]} {assetName}</h3>
              <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">{language === 'ar' ? 'تداول فوري' : 'Instant Trade'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-16 flex flex-col items-center justify-center text-center animate-in zoom-in duration-700 relative z-10">
            <div className="w-24 h-24 gold-gradient text-slate-950 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-amber-500/20">
              <CheckCircle2 size={56} />
            </div>
            <h4 className="text-2xl font-bold mb-3 serif">{t.success}</h4>
            <p className="text-slate-400 text-sm max-w-[200px] leading-relaxed">
              {language === 'ar' 
                ? `لقد قمت بـ ${t[type]} ${quantity} جرام من ${assetName}`
                : `You have successfully ${type === 'buy' ? 'bought' : 'sold'} ${quantity}g of ${assetName}`}
            </p>
          </div>
        ) : (
          <div className="p-8 space-y-8 relative z-10">
            {/* Price Info */}
            <div className="flex justify-between items-center p-6 bg-slate-950/50 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                <Coins size={18} className="text-amber-500" />
                {t.price}
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-white tracking-tight">{currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span className="text-[10px] text-slate-500 ml-2 font-bold uppercase">{currency}/g</span>
              </div>
            </div>

            {/* Quantity Input */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Scale size={14} className="text-amber-500" />
                {t.quantity}
              </label>
              <div className="relative group">
                <input 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-5 text-3xl font-bold focus:outline-none focus:border-amber-500/50 transition-all text-white"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xl">g</span>
              </div>
            </div>

            {/* Total Calculation */}
            <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <span>{t.total}</span>
                <span>{quantity}g × {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold text-sm">{language === 'ar' ? 'القيمة الإجمالية' : 'Total Value'}</span>
                <div className="text-right">
                  <span className="text-3xl font-bold gold-text tracking-tighter">{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span className="text-[10px] text-amber-500/60 ml-2 font-bold">{currency}</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="space-y-4">
              <button 
                onClick={handleConfirm}
                disabled={isProcessing || !quantity || parseFloat(quantity) <= 0}
                className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-2xl ${
                  type === 'buy' 
                    ? 'gold-gradient text-slate-950 hover:opacity-90 shadow-amber-500/20' 
                    : 'bg-white text-slate-950 hover:bg-slate-100 shadow-white/10'
                } disabled:opacity-50 disabled:cursor-not-allowed active:scale-95`}
              >
                {isProcessing ? (
                  <>
                    <Landmark className="animate-spin" size={24} />
                    {t.processing}
                  </>
                ) : (
                  <>
                    {t.confirm}
                    <ArrowRight size={24} className={language === 'ar' ? 'rotate-180' : ''} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
                <Wallet size={14} />
                {t.balance}: {(24500 * (currentPrice / (currentPrice || 1))).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currency}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
