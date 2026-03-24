
import React, { useState, useRef } from 'react';
import { Crown, Star, ShieldCheck, ArrowRight, Diamond, Sparkles, Gem, Heart, Edit2, Camera, Save, X } from 'lucide-react';
import { Language, InventoryItem, Currency } from '../types';

interface PremiumCollectionProps {
  language: Language;
  items: InventoryItem[];
  currency: Currency;
  onUpdateItem: (item: InventoryItem) => void;
}

const PremiumCollection: React.FC<PremiumCollectionProps> = ({ language, items, currency, onUpdateItem }) => {
  const isAr = language === 'ar';
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingItem) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingItem({ ...editingItem, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (editingItem) {
      onUpdateItem(editingItem);
      setEditingItem(null);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-amber-500/30 w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-2xl font-bold serif">{isAr ? 'تعديل تفاصيل القطعة' : 'Edit Piece Details'}</h3>
              <button onClick={() => setEditingItem(null)} className="p-2 hover:bg-white/5 rounded-xl text-slate-400">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 rounded-[2rem] overflow-hidden border-2 border-amber-500/30 relative group">
                  <img src={editingItem.image} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity"
                  >
                    <Camera size={24} className="mb-2" />
                    <span className="text-[10px] font-bold uppercase">{isAr ? 'تغيير الصورة' : 'Change Image'}</span>
                  </button>
                </div>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الوصف (بالعربية)' : 'Description (Arabic)'}</label>
                  <textarea 
                    value={editingItem.description.ar}
                    onChange={(e) => setEditingItem({ ...editingItem, description: { ...editingItem.description, ar: e.target.value } })}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-4 h-24 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الوصف (بالإنجليزية)' : 'Description (English)'}</label>
                  <textarea 
                    value={editingItem.description.en}
                    onChange={(e) => setEditingItem({ ...editingItem, description: { ...editingItem.description, en: e.target.value } })}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-4 h-24 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>

              <button 
                onClick={handleSave}
                className="w-full py-5 gold-gradient text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20"
              >
                <Save size={20} />
                {isAr ? 'حفظ التغييرات' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative h-96 rounded-[3rem] overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1200&q=80" 
          alt="Premium Collection" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
              <Crown size={24} />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-500">{isAr ? 'المجموعة الملكية' : 'Royal Collection'}</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white serif mb-4 tracking-tight">
            {isAr ? 'مجموعة متميزة' : 'Premium Collection'}
          </h2>
          <p className="text-slate-300 max-w-2xl text-lg leading-relaxed">
            {isAr 
              ? 'نخبة من أرقى التصاميم التي تجسد روح الفخامة في دبي، مختارة بعناية لأصحاب الذوق الرفيع.' 
              : 'The elite of the finest designs embodying the spirit of luxury in Dubai, carefully selected for refined tastes.'}
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: <ShieldCheck className="text-amber-500" />, title: isAr ? 'ضمان مدى الحياة' : 'Lifetime Warranty', desc: isAr ? 'شهادة أصالة مع كل قطعة.' : 'Certificate of authenticity with every piece.' },
          { icon: <Gem className="text-amber-500" />, title: isAr ? 'ذهب نقي 100%' : '100% Pure Gold', desc: isAr ? 'نضمن أعلى معايير النقاء العالمي.' : 'We guarantee the highest global purity standards.' },
          { icon: <Sparkles className="text-amber-500" />, title: isAr ? 'تصميم حسب الطلب' : 'Custom Design', desc: isAr ? 'حول خيالك إلى حقيقة مع خبرائنا.' : 'Turn your imagination into reality with our experts.' }
        ].map((f, i) => (
          <div key={i} className="glass-card p-8 rounded-[2rem] border border-amber-500/10 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-2">
              {f.icon}
            </div>
            <h3 className="font-bold text-lg serif">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Collection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item) => (
          <div key={item.id} className="glass-card rounded-[2.5rem] overflow-hidden group border border-white/5 hover:border-amber-500/30 transition-all flex flex-col md:flex-row h-full">
            <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative">
              <img 
                src={item.image} 
                alt={isAr ? item.name.ar : item.name.en} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {item.tag && (
                  <div className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full uppercase tracking-widest">
                    {isAr ? item.tag.ar : item.tag.en}
                  </div>
                )}
                <button 
                  onClick={() => setEditingItem(item)}
                  className="p-1.5 bg-slate-950/50 backdrop-blur-md rounded-lg text-amber-500 border border-amber-500/20 hover:bg-amber-500 hover:text-slate-950 transition-all"
                  title={isAr ? 'تعديل' : 'Edit'}
                >
                  <Edit2 size={14} />
                </button>
              </div>
              <button className="absolute bottom-4 right-4 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white hover:bg-amber-500 hover:text-slate-950 transition-all">
                <Heart size={20} />
              </button>
            </div>
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold serif leading-tight">{isAr ? item.name.ar : item.name.en}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{isAr ? item.description.ar : item.description.en}</p>
                <div className="flex items-center gap-2 text-amber-500">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <span className="text-[10px] font-bold text-slate-500 ml-2">(48 {isAr ? 'تقييم' : 'Reviews'})</span>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'السعر الحصري' : 'Exclusive Price'}</span>
                  <span className="text-2xl font-bold gold-text">{item.price.toLocaleString()} {currency}</span>
                </div>
                <button className="p-4 bg-amber-500 rounded-2xl text-slate-950 hover:scale-105 transition-all shadow-lg shadow-amber-500/20">
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="glass-card rounded-[3rem] p-12 border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-3xl font-bold serif">{isAr ? 'هل تبحث عن شيء فريد؟' : 'Looking for something unique?'}</h3>
          <p className="text-slate-400 max-w-md">
            {isAr 
              ? 'تواصل مع مصممينا المحترفين لابتكار قطعة تعبر عن شخصيتك وتراثك.' 
              : 'Connect with our professional designers to create a piece that expresses your personality and heritage.'}
          </p>
        </div>
        <button className="px-10 py-5 gold-gradient text-slate-950 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/20 hover:scale-105 transition-all flex items-center gap-3">
          <Diamond size={24} />
          {isAr ? 'احجز استشارة تصميم' : 'Book Design Consultation'}
        </button>
      </div>
    </div>
  );
};

export default PremiumCollection;
