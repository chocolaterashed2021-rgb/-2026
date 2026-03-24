
import React, { useState, useRef } from 'react';
import { 
  Package, Plus, Edit2, Trash2, Camera, Save, X, 
  DollarSign, Search, Filter,
  ArrowUpRight, AlertCircle
} from 'lucide-react';
import { useAppContext } from '../src/context/AppContext';
import { InventoryItem } from '../types';

const InventoryManager: React.FC = () => {
  const { 
    language, 
    selectedCurrency: currency, 
    inventoryItems: items, 
    handleAddItem: onAddItem, 
    handleUpdateItem: onUpdateItem, 
    handleDeleteItem: onDeleteItem 
  } = useAppContext();

  const isAr = language === 'ar';
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: { ar: '', en: '' },
    description: { ar: '', en: '' },
    price: 0,
    stock: 0,
    category: 'necklace',
    image: 'https://picsum.photos/seed/gold/400/400'
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onUpdateItem({ ...formData, id: editingId } as InventoryItem);
      setEditingId(null);
    } else {
      onAddItem({ ...formData, id: Date.now().toString() } as InventoryItem);
      setIsAdding(false);
    }
    setFormData({
      name: { ar: '', en: '' },
      description: { ar: '', en: '' },
      price: 0,
      stock: 0,
      category: 'necklace',
      image: 'https://picsum.photos/seed/gold/400/400'
    });
  };

  const startEdit = (item: InventoryItem) => {
    setFormData(item);
    setEditingId(item.id);
    setIsAdding(true);
  };

  const filteredItems = items.filter(item => 
    item.name.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.name.ar.includes(searchTerm)
  );

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-amber-500 rounded-2xl text-slate-950 shadow-lg shadow-amber-500/20">
            <Package size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold serif">{isAr ? 'إدارة المخزون' : 'Inventory Management'}</h2>
            <p className="text-slate-400 text-sm">{isAr ? 'تحكم في منتجاتك، أسعارك، وصورك' : 'Control your products, prices, and images'}</p>
          </div>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setEditingId(null); }}
          className="px-6 py-4 gold-gradient text-slate-950 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-amber-500/20 hover:scale-105 transition-all"
        >
          <Plus size={20} />
          {isAr ? 'إضافة منتج جديد' : 'Add New Product'}
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
            <ArrowUpRight size={24} />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'إجمالي المنتجات' : 'Total Products'}</div>
            <div className="text-2xl font-bold">{items.length}</div>
          </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
            <DollarSign size={24} />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'قيمة المخزون' : 'Inventory Value'}</div>
            <div className="text-2xl font-bold">
              {items.reduce((acc, item) => acc + (item.price * item.stock), 0).toLocaleString()} {currency}
            </div>
          </div>
        </div>
        <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500">
            <AlertCircle size={24} />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{isAr ? 'نقص المخزون' : 'Low Stock'}</div>
            <div className="text-2xl font-bold">{items.filter(i => i.stock < 5).length}</div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text"
            placeholder={isAr ? 'ابحث عن منتج...' : 'Search products...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-amber-500/50 transition-all"
          />
        </div>
        <button className="px-6 py-4 bg-slate-900/50 border border-white/10 rounded-2xl text-slate-400 flex items-center gap-2 hover:text-white transition-all">
          <Filter size={20} />
          {isAr ? 'تصفية' : 'Filter'}
        </button>
      </div>

      {/* Add/Edit Modal Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-amber-500/20 w-full max-w-2xl rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-2xl font-bold serif">
                {editingId ? (isAr ? 'تعديل المنتج' : 'Edit Product') : (isAr ? 'إضافة منتج جديد' : 'Add New Product')}
              </h3>
              <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-xl text-slate-400">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[70vh] custom-scrollbar">
              {/* Image Upload */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-40 h-40 rounded-3xl overflow-hidden border-2 border-dashed border-amber-500/30 relative group">
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity"
                  >
                    <Camera size={24} className="mb-2" />
                    <span className="text-[10px] font-bold uppercase">{isAr ? 'تغيير الصورة' : 'Change Image'}</span>
                  </button>
                </div>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الاسم (بالعربية)' : 'Name (Arabic)'}</label>
                  <input 
                    required
                    type="text"
                    value={formData.name?.ar}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: { ...prev.name!, ar: e.target.value } }))}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الاسم (بالإنجليزية)' : 'Name (English)'}</label>
                  <input 
                    required
                    type="text"
                    value={formData.name?.en}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: { ...prev.name!, en: e.target.value } }))}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'السعر' : 'Price'}</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      required
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                      className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 pl-12 focus:outline-none focus:border-amber-500/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الكمية' : 'Stock'}</label>
                  <input 
                    required
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData(prev => ({ ...prev, stock: parseInt(e.target.value) }))}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAr ? 'الوصف (بالعربية)' : 'Description (Arabic)'}</label>
                <textarea 
                  value={formData.description?.ar}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: { ...prev.description!, ar: e.target.value } }))}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 h-24 focus:outline-none focus:border-amber-500/50"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 py-4 gold-gradient text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2">
                  <Save size={20} />
                  {isAr ? 'حفظ المنتج' : 'Save Product'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-8 py-4 bg-slate-800 text-white rounded-2xl font-bold"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className="glass-card rounded-[2.5rem] overflow-hidden group border border-white/5 hover:border-amber-500/30 transition-all">
            <div className="h-56 overflow-hidden relative">
              <img src={item.image} alt={item.name.en} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full uppercase">
                {item.category}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button 
                  onClick={() => startEdit(item)}
                  className="p-4 bg-white text-slate-950 rounded-2xl hover:scale-110 transition-all"
                >
                  <Edit2 size={20} />
                </button>
                <button 
                  onClick={() => onDeleteItem(item.id)}
                  className="p-4 bg-rose-500 text-white rounded-2xl hover:scale-110 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold serif">{isAr ? item.name.ar : item.name.en}</h3>
                <div className="text-amber-500 font-bold">{item.price.toLocaleString()} {currency}</div>
              </div>
              <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                {isAr ? item.description.ar : item.description.en}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${item.stock > 10 ? 'bg-emerald-500' : item.stock > 0 ? 'bg-amber-500' : 'bg-rose-500'}`} />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">
                    {isAr ? `${item.stock} في المخزن` : `${item.stock} in stock`}
                  </span>
                </div>
                <button 
                  onClick={() => startEdit(item)}
                  className="text-[10px] text-amber-500 font-bold uppercase hover:underline"
                >
                  {isAr ? 'تعديل السعر' : 'Edit Price'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryManager;
