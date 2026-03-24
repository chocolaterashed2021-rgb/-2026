
import React, { createContext, useContext, useState, useEffect, useRef, useMemo, ReactNode } from 'react';
import { 
  GoldMarketData, ChatMessage, InspectionResult, Language, AssistantCharacterId, 
  UserProfile, PriceAlert, PurchaseRecord, InventoryItem, Currency, GoldPrice,
  ExchangeRates
} from '../../types';
import { getGoldAssistantResponse, generateSpeech, decodeBase64 } from '../../services/geminiService';
import { useAppSounds } from '../../hooks/useAppSounds';
import { CHARACTERS } from '../constants/characters';

interface AppContextType {
  // State
  language: Language;
  setLanguage: (lang: Language) => void;
  marketData: GoldMarketData;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  inputText: string;
  setInputText: (text: string) => void;
  isTyping: boolean;
  isSpeaking: boolean;
  selectedCharacter: AssistantCharacterId;
  setSelectedCharacter: (id: AssistantCharacterId) => void;
  alerts: PriceAlert[];
  setAlerts: React.Dispatch<React.SetStateAction<PriceAlert[]>>;
  notifications: {id: string, message: string, type: 'success' | 'info'}[];
  inventoryItems: InventoryItem[];
  setInventoryItems: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  savingsGoals: { id: string; title: { ar: string; en: string }; targetWeight: number; currentWeight: number }[];
  setSavingsGoals: React.Dispatch<React.SetStateAction<{ id: string; title: { ar: string; en: string }; targetWeight: number; currentWeight: number }[]>>;
  
  // Filtering & Sorting
  karatFilter: string[];
  setKaratFilter: (filter: string[]) => void;
  sortBy: 'karat' | 'price' | 'change';
  setSortBy: (sort: 'karat' | 'price' | 'change') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (order: 'asc' | 'desc') => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (curr: Currency) => void;
  chartKarat: string;
  setChartKarat: (karat: string) => void;
  filteredGoldPrices: { key: string; karat: number; data: GoldPrice }[];
  triggeredAlerts: PriceAlert[];
  setTriggeredAlerts: React.Dispatch<React.SetStateAction<PriceAlert[]>>;
  isLiveConsultationOpen: boolean;
  setIsLiveConsultationOpen: (open: boolean) => void;
  isAnalysisOpen: boolean;
  setIsAnalysisOpen: (open: boolean) => void;
  analysisImage: string | null;
  setAnalysisImage: (img: string | null) => void;
  viewingCharacterId: AssistantCharacterId | null;
  setViewingCharacterId: (id: AssistantCharacterId | null) => void;

  // Actions
  addNotification: (message: string, type?: 'success' | 'info') => void;
  handleSpeak: (text: string) => Promise<void>;
  handleSendMessage: () => Promise<void>;
  handleAddAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt' | 'isActive'>) => void;
  handleEarnPoints: (points: number) => void;
  handleToggleAlert: (id: string) => void;
  handleDeleteAlert: (id: string) => void;
  handleTransactionConfirm: (quantity: number, total: number, type: 'buy' | 'sell') => void;
  handleAddPurchase: (purchase: Omit<PurchaseRecord, 'id'>) => void;
  handleDeletePurchase: (id: string) => void;
  handleAddInventoryItem: (item: InventoryItem) => void;
  handleUpdateInventoryItem: (item: InventoryItem) => void;
  handleDeleteInventoryItem: (id: string) => void;
  handleCloseAnalysis: () => void;
  handleImageUpload: () => void;
  refreshMarketData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { playClick, playSuccess, playNotification } = useAppSounds();
  const [language, setLanguage] = useState<Language>('ar');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const currentAudioSource = useRef<AudioBufferSourceNode | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<AssistantCharacterId>('layla');
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [triggeredAlerts, setTriggeredAlerts] = useState<PriceAlert[]>([]);
  const [isLiveConsultationOpen, setIsLiveConsultationOpen] = useState(false);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const [analysisImage, setAnalysisImage] = useState<string | null>(null);
  const [viewingCharacterId, setViewingCharacterId] = useState<AssistantCharacterId | null>(null);
  const [notifications, setNotifications] = useState<{id: string, message: string, type: 'success' | 'info'}[]>([]);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: '1',
      name: { ar: 'عقد "شمس دبي" - عيار 24', en: 'Dubai Sun Necklace - 24K' },
      description: { ar: 'تصميم فريد مستوحى من غروب الشمس في دبي، مصنوع من أنقى أنواع الذهب.', en: 'Unique design inspired by Dubai sunset, crafted from the purest gold.' },
      price: 45000,
      image: 'https://picsum.photos/seed/premium1/800/800',
      stock: 12,
      category: 'necklace',
      tag: { ar: 'الأكثر مبيعاً', en: 'Bestseller' }
    },
    {
      id: '2',
      name: { ar: 'سوار "لؤلؤة الخليج" - ذهب وألماس', en: 'Gulf Pearl Bracelet - Gold & Diamond' },
      description: { ar: 'مزيج ساحر بين الذهب الأبيض واللؤلؤ الطبيعي مع لمسات من الألماس.', en: 'Enchanting blend of white gold and natural pearls with diamond accents.' },
      price: 82500,
      image: 'https://picsum.photos/seed/premium2/800/800',
      stock: 5,
      category: 'bracelet',
      tag: { ar: 'حصري', en: 'Exclusive' }
    },
    {
      id: '3',
      name: { ar: 'خاتم "برج العرب" الملكي', en: 'Royal Burj Al Arab Ring' },
      description: { ar: 'خاتم مرصع بالزمرد والذهب الأصفر، يجسد الفخامة في كل تفاصيله.', en: 'Emerald and yellow gold ring, embodying luxury in every detail.' },
      price: 28900,
      image: 'https://picsum.photos/seed/premium3/800/800',
      stock: 8,
      category: 'ring',
      tag: { ar: 'إصدار محدود', en: 'Limited Edition' }
    }
  ]);
  const [savingsGoals, setSavingsGoals] = useState([
    { id: '1', title: { ar: 'سبيكة 10 جرام', en: '10g Gold Bar' }, targetWeight: 10, currentWeight: 4.5 },
    { id: '2', title: { ar: 'خاتم زفاف', en: 'Wedding Ring' }, targetWeight: 5, currentWeight: 5 },
  ]);

  const [karatFilter, setKaratFilter] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'karat' | 'price' | 'change'>('karat');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('AED');
  const [chartKarat, setChartKarat] = useState<string>('24K');

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Khaled',
    avatar: 'https://picsum.photos/seed/khaled/200/200',
    preferredLanguage: 'ar',
    preferredRegion: 'UAE',
    preferredCurrency: 'AED',
    points: 1250,
    tier: 'pro',
    alerts: [],
    characterCustomizations: {},
    voiceEnabled: true,
    paymentMethods: [],
    speechRate: 1.0,
    callHistory: [],
    purchases: []
  });

  const [marketData, setMarketData] = useState<GoldMarketData>({
    gold24K: { price: 602.69, buyPrice: 620.77, sellPrice: 602.69, change: 1.57, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 590 }, { time: '11:00', price: 595 }, { time: '13:00', price: 592 }, { time: '15:00', price: 598 }, { time: '17:00', price: 602.69 }
    ] },
    gold22K: { price: 552.46, buyPrice: 569.04, sellPrice: 552.46, change: 1.57, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 540 }, { time: '11:00', price: 545 }, { time: '13:00', price: 542 }, { time: '15:00', price: 548 }, { time: '17:00', price: 552.46 }
    ] },
    gold21K: { price: 527.35, buyPrice: 543.17, sellPrice: 527.35, change: 1.57, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 515 }, { time: '11:00', price: 520 }, { time: '13:00', price: 518 }, { time: '15:00', price: 523 }, { time: '17:00', price: 527.35 }
    ] },
    gold18K: { price: 452.02, buyPrice: 465.58, sellPrice: 452.02, change: 1.57, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 440 }, { time: '11:00', price: 445 }, { time: '13:00', price: 442 }, { time: '15:00', price: 448 }, { time: '17:00', price: 452.02 }
    ] },
    gold14K: { price: 351.57, buyPrice: 362.11, sellPrice: 351.57, change: 1.57, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 340 }, { time: '11:00', price: 345 }, { time: '13:00', price: 342 }, { time: '15:00', price: 348 }, { time: '17:00', price: 351.57 }
    ] },
    silver: { price: 3.45, change: 1.25, trend: 'up', lastUpdate: '5:32 PM', history: [
      { time: '09:00', price: 3.30 }, { time: '11:00', price: 3.35 }, { time: '13:00', price: 3.32 }, { time: '15:00', price: 3.40 }, { time: '17:00', price: 3.45 }
    ] },
    copper: { price: 0.045, change: -0.5, trend: 'down', lastUpdate: '5:32 PM', history: [] },
    exchangeRates: {
      AED_TO_JPY: 41.2,
      SAR_TO_JPY: 40.5,
      USD_TO_AED: 3.67,
      AED_TO_SAR: 1.02,
      USD_TO_SAR: 3.75
    }
  });

  const filteredGoldPrices = useMemo(() => {
    const rates = marketData.exchangeRates;
    const getRate = (to: Currency) => {
      if (to === 'AED') return 1;
      if (to === 'JPY') return rates.AED_TO_JPY;
      if (to === 'SAR') return rates.AED_TO_SAR;
      if (to === 'USD') return 1 / rates.USD_TO_AED;
      return 1;
    };

    const currentRate = getRate(selectedCurrency);

    let entries = Object.entries(marketData)
      .filter(([k]) => k.startsWith('gold'))
      .map(([key, data]) => {
        const d = data as GoldPrice;
        return { 
          key, 
          karat: parseInt(key.replace('gold', '').replace('K', '')), 
          data: {
            ...d,
            price: d.price * currentRate,
            buyPrice: (d.buyPrice || d.price) * currentRate,
            sellPrice: (d.sellPrice || d.price) * currentRate,
          }
        };
      });

    if (karatFilter.length > 0) {
      entries = entries.filter(e => karatFilter.includes(`${e.karat}K`));
    }

    entries.sort((a, b) => {
      let valA, valB;
      if (sortBy === 'karat') {
        valA = a.karat;
        valB = b.karat;
      } else if (sortBy === 'price') {
        valA = a.data.price;
        valB = b.data.price;
      } else {
        valA = Math.abs(a.data.change);
        valB = Math.abs(b.data.change);
      }
      
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    });

    return entries;
  }, [marketData, karatFilter, sortBy, sortOrder, selectedCurrency]);

  const addNotification = (message: string, type: 'success' | 'info' = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    
    if (type === 'success') {
      playSuccess();
    } else {
      playNotification();
    }
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const refreshMarketData = () => {
    setMarketData(prev => {
      const newData = { ...prev };
      const keys = ['gold24K', 'gold22K', 'gold21K', 'gold18K', 'gold14K', 'silver'] as const;
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      
      keys.forEach(k => {
        const fluctuation = (Math.random() - 0.5) * 0.4;
        const newPrice = Number((prev[k].price + fluctuation).toFixed(2));
        const newHistory = [...prev[k].history, { time, price: newPrice }].slice(-30);
        
        newData[k] = {
          ...prev[k],
          price: newPrice,
          change: Number((prev[k].change + fluctuation / 10).toFixed(2)),
          trend: fluctuation >= 0 ? 'up' : 'down',
          lastUpdate: time,
          history: newHistory
        };
      });
      return newData;
    });
  };

  useEffect(() => {
    const interval = setInterval(refreshMarketData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Price Drop Alert Logic
  useEffect(() => {
    const checkPriceDrop = () => {
      if (marketData.gold24K.change < -1.0) {
        const msg = language === 'ar' 
          ? `انخفض سعر الذهب اليوم بمقدار ${Math.abs(marketData.gold24K.change)}%. الآن وقت مناسب للشراء!`
          : `Gold price dropped by ${Math.abs(marketData.gold24K.change)}% today. Great time to buy!`;
        
        setNotifications(prev => {
          if (prev.some(n => n.message === msg)) return prev;
          playNotification();
          return [...prev, { id: 'price-drop', message: msg, type: 'info' }];
        });
      }
    };
    checkPriceDrop();
  }, [marketData, language]);

  // Check alerts whenever market data changes
  useEffect(() => {
    alerts.forEach(alert => {
      if (!alert.isActive) return;
      
      const currentPrice = (marketData as any)[`gold${alert.karat}`]?.price;
      if (currentPrice && currentPrice >= alert.targetValue) {
        const msg = language === 'ar'
          ? `تنبيه! وصل سعر الذهب ${alert.karat} إلى ${currentPrice} درهم (هدفك: ${alert.targetValue})`
          : `Alert! ${alert.karat} Gold reached ${currentPrice} AED (Target: ${alert.targetValue})`;
        
        addNotification(msg, 'info');
        setTriggeredAlerts(prev => {
          if (prev.some(a => a.id === alert.id && a.createdAt === alert.createdAt)) return prev;
          return [{...alert, createdAt: new Date().toISOString()}, ...prev].slice(0, 10);
        });
      }
    });
  }, [marketData, alerts, language]);

  const handleSpeak = async (text: string) => {
    if (!userProfile.voiceEnabled) return;

    if (currentAudioSource.current) {
      try {
        currentAudioSource.current.stop();
      } catch (e) {}
      currentAudioSource.current = null;
    }

    const char = CHARACTERS.find(c => c.id === selectedCharacter);
    const voice = userProfile.globalVoice || char?.voice || 'Kore';
    
    setIsSpeaking(true);
    const base64Audio = await generateSpeech(text, voice);
    
    if (base64Audio) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const arrayBuffer = decodeBase64(base64Audio).buffer;
      const dataInt16 = new Int16Array(arrayBuffer);
      const float32Data = new Float32Array(dataInt16.length);
      for (let i = 0; i < dataInt16.length; i++) {
        float32Data[i] = dataInt16[i] / 32768.0;
      }
      const audioBuffer = audioCtx.createBuffer(1, float32Data.length, 24000);
      audioBuffer.getChannelData(0).set(float32Data);
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.playbackRate.value = userProfile.speechRate;
      source.connect(audioCtx.destination);
      
      source.onended = () => {
        setIsSpeaking(false);
        currentAudioSource.current = null;
      };
      
      currentAudioSource.current = source;
      source.start(0);
    } else {
      setIsSpeaking(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', content: inputText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
      const response = await getGoldAssistantResponse(
        history,
        selectedCharacter,
        language,
        marketData,
        userProfile
      );

      setMessages(prev => [...prev, { role: 'assistant', content: response, characterId: selectedCharacter }]);
      
      if (userProfile.voiceEnabled) {
        handleSpeak(response);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: language === 'ar' ? 'عذراً، حدث خطأ' : 'Sorry, an error occurred', characterId: selectedCharacter }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAddAlert = (newAlert: Omit<PriceAlert, 'id' | 'createdAt' | 'isActive'>) => {
    const alert: PriceAlert = {
      ...newAlert,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      isActive: true
    };
    setAlerts(prev => [...prev, alert]);
    
    const msg = language === 'ar' 
      ? `تم ضبط تنبيه لعيار ${alert.karat} عند سعر ${alert.targetValue} درهم`
      : `Alert set for ${alert.karat} at ${alert.targetValue} AED`;
    
    addNotification(msg, 'success');
  };

  const handleEarnPoints = (points: number) => {
    setUserProfile(prev => ({ ...prev, points: prev.points + points }));
    addNotification(language === 'ar' ? `لقد ربحت ${points} نقطة!` : `You earned ${points} points!`, 'success');
  };

  const handleToggleAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleTransactionConfirm = (quantity: number, total: number, type: 'buy' | 'sell') => {
    const msg = language === 'ar'
      ? `تم تنفيذ العملية بنجاح: ${type === 'buy' ? 'شراء' : 'بيع'} ${quantity} جرام بقيمة ${total.toFixed(2)}`
      : `Transaction successful: ${type === 'buy' ? 'Bought' : 'Sold'} ${quantity}g for ${total.toFixed(2)}`;
    
    addNotification(msg, 'success');
  };

  const handleAddPurchase = (purchase: Omit<PurchaseRecord, 'id'>) => {
    const record: PurchaseRecord = {
      ...purchase,
      id: Math.random().toString(36).substr(2, 9)
    };
    setUserProfile(prev => ({
      ...prev,
      purchases: [record, ...prev.purchases]
    }));
    playSuccess();
    addNotification(language === 'ar' ? 'تمت إضافة العملية بنجاح' : 'Purchase added successfully', 'success');
  };

  const handleDeletePurchase = (id: string) => {
    setUserProfile(prev => ({
      ...prev,
      purchases: prev.purchases.filter(p => p.id !== id)
    }));
    playClick();
  };

  const handleAddInventoryItem = (item: InventoryItem) => {
    setInventoryItems(prev => [item, ...prev]);
    playSuccess();
    addNotification(language === 'ar' ? 'تمت إضافة المنتج بنجاح' : 'Product added successfully', 'success');
  };

  const handleUpdateInventoryItem = (item: InventoryItem) => {
    setInventoryItems(prev => prev.map(i => i.id === item.id ? item : i));
    playSuccess();
    addNotification(language === 'ar' ? 'تم تحديث المنتج بنجاح' : 'Product updated successfully', 'success');
  };

  const handleDeleteInventoryItem = (id: string) => {
    setInventoryItems(prev => prev.filter(i => i.id !== id));
    playClick();
    addNotification(language === 'ar' ? 'تم حذف المنتج' : 'Product deleted', 'info');
  };

  const handleCloseAnalysis = () => {
    setIsAnalysisOpen(false);
  };

  const handleImageUpload = () => {
    // In a real app, this would open a file picker
    const mockImage = `https://picsum.photos/seed/${Math.random()}/800/800`;
    setAnalysisImage(mockImage);
    addNotification(language === 'ar' ? 'تم تحميل الصورة بنجاح' : 'Image uploaded successfully', 'success');
  };

  const value = {
    language, setLanguage,
    marketData,
    userProfile, setUserProfile,
    activeTab, setActiveTab,
    messages, setMessages,
    inputText, setInputText,
    isTyping, isSpeaking,
    selectedCharacter, setSelectedCharacter,
    alerts, setAlerts,
    notifications,
    inventoryItems, setInventoryItems,
    savingsGoals, setSavingsGoals,
    karatFilter, setKaratFilter,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
    selectedCurrency, setSelectedCurrency,
    chartKarat, setChartKarat,
    filteredGoldPrices,
    triggeredAlerts, setTriggeredAlerts,
    isLiveConsultationOpen, setIsLiveConsultationOpen,
    isAnalysisOpen, setIsAnalysisOpen,
    analysisImage, setAnalysisImage,
    viewingCharacterId, setViewingCharacterId,
    addNotification,
    handleSpeak,
    handleSendMessage,
    handleAddAlert,
    handleEarnPoints,
    handleToggleAlert,
    handleDeleteAlert,
    handleTransactionConfirm,
    handleAddPurchase,
    handleDeletePurchase,
    handleAddInventoryItem,
    handleUpdateInventoryItem,
    handleDeleteInventoryItem,
    handleCloseAnalysis,
    handleImageUpload,
    refreshMarketData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
