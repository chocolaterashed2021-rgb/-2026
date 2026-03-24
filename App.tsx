
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  LayoutDashboard, Scan, MessageSquare, ShieldCheck, Globe, X, Send, Loader2,
  Award, ShieldAlert, QrCode, Download, Camera, Sparkles, Star, CheckCircle2,
  BarChart3, Layers, Diamond, Coins, Settings, Zap, AlertTriangle, Scale, Package,
  Headphones, Mic, Keyboard, Volume2, Bell, Plus, Trash2, Share2, BookOpen, Video,
  VolumeX, Smile, Minus, FastForward, UserCheck, Flame, Palette, History, Wallet, LineChart, Briefcase, Check, Compass, Heart,
  Ghost, Gauge, ChevronRight, MicOff, RefreshCw, Clock, Info, Edit2, Wand2, User, TrendingUp, TrendingDown, ArrowUpRight, ShoppingCart, Landmark, Crown, Lock, CreditCard, Apple,
  AudioLines, MessageCircle, Activity, Target, Phone, PhoneOff, RotateCcw, ArrowLeftRight, Calculator, Users, Hourglass, Timer, Filter, ArrowUpDown, MapPin, HelpCircle
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { GoogleGenAI, Modality, Blob, LiveServerMessage } from '@google/genai';
import { GoldMarketData, ChatMessage, InspectionResult, Language, AssistantCharacterId, AssetType, UserProfile, SubscriptionTier, PriceAlert, CustomCharacterSettings, DialogueStyle, ArchetypeId, GoldPrice, DiamondSpecs, SilverSpecs, Currency, ExchangeRates, SubscriptionPlan, PaymentMethod } from './types';
import { analyzeAsset, getGoldAssistantResponse, buildLiveSystemInstruction, decodeBase64, encodeBase64, decodeAudioData, generateSpeech } from './services/geminiService';
import GoldCalculator from './components/GoldCalculator';
import PriceAlerts from './components/PriceAlerts';
import GoldHistoryChart from './components/GoldHistoryChart';
import RealTimeKaratChart from './components/RealTimeKaratChart';
import PremiumCollection from './components/PremiumCollection';
import KaratComparisonGrid from './components/KaratComparisonGrid';
import PriceCard from './components/PriceCard';
import TransactionModal from './components/TransactionModal';
import GoldGuide from './components/GoldGuide';
import JewelryInspector from './components/JewelryInspector';
import LiveConsultation from './components/LiveConsultation';
import SettingsTab from './components/Settings';
import CharacterProfile from './components/CharacterProfile';
import CharacterGallery from './components/CharacterGallery';
import CallHistory from './components/CallHistory';
import { useAppSounds } from './hooks/useAppSounds';
import { CHARACTERS } from './src/constants/characters';
import { useAppContext } from './src/context/AppContext';
import Portfolio from './components/Portfolio';
import MarketAnalysis from './components/MarketAnalysis';
import GoldSavingsPlan from './components/GoldSavingsPlan';
import MarketComparison from './components/MarketComparison';
import JewelryDesignAI from './components/JewelryDesignAI';
import RewardsTab from './components/RewardsTab';
import GoldSoukNavigator from './components/GoldSoukNavigator';
import MarketSentiment from './components/MarketSentiment';
import SavingsGoal from './components/SavingsGoal';
import MarketNews from './components/MarketNews';
import PriceComparison from './components/PriceComparison';
import BuyersGuide from './components/BuyersGuide';
import InvestmentQuiz from './components/InvestmentQuiz';
import SmartTips from './components/SmartTips';
import PortfolioSummary from './components/PortfolioSummary';
import GoldInspection from './components/GoldInspection';
import ShowcaseVideoGenerator from './components/ShowcaseVideoGenerator';
import PricePredictionPro from './components/PricePredictionPro';
import CurrencyConverter from './components/CurrencyConverter';
import GoldNewsTicker from './components/GoldNewsTicker';
import InventoryManager from './components/InventoryManager';
import GoldZakatCalculator from './components/GoldZakatCalculator';
import { PurchaseRecord, InventoryItem } from './types';

// New V2 Components
import SplashScreen from './components/v2/SplashScreen';
import WelcomeScreen from './components/v2/WelcomeScreen';
import LoginScreen from './components/v2/LoginScreen';
import MainLayout from './components/v2/MainLayout';
import { FirebaseProvider, ErrorBoundary } from './components/FirebaseContext';

const ARCHETYPES: { id: ArchetypeId; label: { ar: string; en: string }; icon: any; desc: { ar: string; en: string } }[] = [
  { id: 'default', label: { ar: 'افتراضي', en: 'Default' }, icon: <UserCheck size={18}/>, desc: { ar: 'شخصية مهنية متزنة', en: 'Balanced professional style' } },
  { id: 'wise_elder', label: { ar: 'حكيم متأصل', en: 'Wise Elder' }, icon: <History size={18}/>, desc: { ar: 'نصائح مبنية على الخبرة والتراث', en: 'Advice rooted in heritage' } },
  { id: 'enthusiastic_newbie', label: { ar: 'متحمس للغاية', en: 'Enthusiastic' }, icon: <Sparkles size={18}/>, desc: { ar: 'طاقة عالية وتفاعل إيجابي', en: 'High energy and positivity' } },
  // Fix line 34: Completing the ARCHETYPES array properly with required fields
  { id: 'sarcastic_expert', label: { ar: 'خبير ساخر', en: 'Sarcastic Expert' }, icon: <Ghost size={18}/>, desc: { ar: 'ذكي ولكن متهكم قليلاً', en: 'Brilliant but slightly cynical' } },
  { id: 'minimalist', label: { ar: 'موجز', en: 'Minimalist' }, icon: <Minus size={18}/>, desc: { ar: 'إجابات مباشرة ومختصرة', en: 'Extremely brief and direct' } },
  { id: 'friendly_guide', label: { ar: 'مرشد ودود', en: 'Friendly Guide' }, icon: <Compass size={18}/>, desc: { ar: 'أسلوب ترحيبي وداعم', en: 'Welcoming and supportive style' } },
  { id: 'sharp_analyst', label: { ar: 'محلل دقيق', en: 'Sharp Analyst' }, icon: <LineChart size={18}/>, desc: { ar: 'تركيز على البيانات والأرقام', en: 'Focus on data and numbers' } },
  { id: 'empathetic_listener', label: { ar: 'مستمع متعاطف', en: 'Empathetic Listener' }, icon: <Heart size={18}/>, desc: { ar: 'فهم عميق لاحتياجاتك', en: 'Deep understanding of your needs' } },
];

// Implementation of the main App component
const App = () => {
  const { playClick, playSuccess, playNotification } = useAppSounds();
  const {
    language, setLanguage,
    marketData, setMarketData,
    userProfile, setUserProfile,
    activeTab, setActiveTab,
    messages, setMessages,
    inputText, setInputText,
    isTyping, setIsTyping,
    isSpeaking, setIsSpeaking,
    selectedCharacter, setSelectedCharacter,
    alerts, setAlerts,
    triggeredAlerts, setTriggeredAlerts,
    notifications, setNotifications,
    inventoryItems, setInventoryItems,
    savingsGoals, setSavingsGoals,
    karatFilter, setKaratFilter,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
    selectedCurrency, setSelectedCurrency,
    chartKarat, setChartKarat,
    filteredGoldPrices,
    isLiveConsultationOpen, setIsLiveConsultationOpen,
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
    refreshMarketData
  } = useAppContext();

  const [appState, setAppState] = useState<'splash' | 'welcome' | 'login' | 'main'>('splash');

  const handleTabChange = (tab: any) => {
    setActiveTab(tab);
    playClick();
  };

  const currentAudioSource = useRef<AudioBufferSourceNode | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const marketImageInputRef = useRef<HTMLInputElement>(null);

  const [marketAnalysisImage, setMarketAnalysisImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'avatar' | 'market') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (type === 'logo') {
          setCustomLogo(base64String);
        } else if (type === 'avatar') {
          setUserProfile(prev => ({ ...prev, avatar: base64String }));
        } else if (type === 'market') {
          setMarketAnalysisImage(base64String);
          setShowAnalysis(true);
        }
        addNotification(
          language === 'ar' ? 'تم تحديث الصورة بنجاح' : 'Image updated successfully',
          'success'
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const [isLiveConsultationOpenLocal, setIsLiveConsultationOpenLocal] = useState(false); // This was local, but we have isLiveConsultationOpen in context.
  // I'll use the context one.

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (activeTab === 'chat') {
      scrollToBottom();
    }
  }, [messages, isTyping, activeTab]);

  const [transactionModal, setTransactionModal] = useState<{
    isOpen: boolean;
    type: 'buy' | 'sell';
    assetName: string;
    currentPrice: number;
  }>({
    isOpen: false,
    type: 'buy',
    assetName: '',
    currentPrice: 0
  });

  const handleCallEnd = (durationSeconds: number) => {
    const newCall = {
      id: Math.random().toString(36).substr(2, 9),
      characterId: selectedCharacter,
      date: new Date().toISOString(),
      durationSeconds
    };
    setUserProfile(prev => ({
      ...prev,
      callHistory: [...prev.callHistory, newCall]
    }));
  };

  const handleClearCallHistory = () => {
    setUserProfile(prev => ({ ...prev, callHistory: [] }));
  };

  const handleDeleteCall = (id: string) => {
    setUserProfile(prev => ({
      ...prev,
      callHistory: prev.callHistory.filter(c => c.id !== id)
    }));
  };

  const handleInspectionResult = (result: InspectionResult) => {
    if (result.isLikelyGenuine) {
      addNotification(
        language === 'ar' ? 'تم التحقق: القطعة أصلية وموثوقة' : 'Verified: Asset is genuine and trusted',
        'success'
      );
    } else {
      addNotification(
        language === 'ar' ? 'تنبيه: اشتباه في تلاعب أو غش!' : 'Warning: Suspected manipulation or fraud detected!',
        'info'
      );
    }
  };

  const handleOpenTransaction = (type: 'buy' | 'sell', quantity: number, price: number) => {
    setTransactionModal({
      isOpen: true,
      type,
      assetName: 'Gold',
      currentPrice: price
    });
  };

  if (appState === 'splash') {
    return <SplashScreen onFinish={() => setAppState('welcome')} />;
  }

  if (appState === 'welcome') {
    return (
      <WelcomeScreen 
        onLogin={() => setAppState('login')} 
        onSignup={() => setAppState('login')} 
        onGuest={() => setAppState('main')} 
      />
    );
  }

  if (appState === 'login') {
    return (
      <LoginScreen 
        onLoginSuccess={() => setAppState('main')} 
        onBack={() => setAppState('welcome')} 
      />
    );
  }

  if (appState === 'main') {
    return <MainLayout onStartConsultation={() => setIsLiveConsultationOpen(true)} />;
  }

  return (
    <FirebaseProvider>
      <ErrorBoundary>
        <div className={`min-h-screen dubai-skyline text-slate-100 font-sans ${language === 'ar' ? 'rtl text-right' : 'ltr text-left'}`}>
          {/* Market Analysis Modal */}
      {showAnalysis && (
        <MarketAnalysis 
          language={language}
          marketData={marketData}
          currency={selectedCurrency}
          onClose={() => setShowAnalysis(false)}
          analysisImage={marketAnalysisImage}
          onImageUpload={() => marketImageInputRef.current?.click()}
        />
      )}

      {/* Sidebar Navigation */}
      <input 
        type="file" 
        ref={logoInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={(e) => handleImageUpload(e, 'logo')} 
      />
      <input 
        type="file" 
        ref={avatarInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={(e) => handleImageUpload(e, 'avatar')} 
      />
      <input 
        type="file" 
        ref={marketImageInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={(e) => handleImageUpload(e, 'market')} 
      />
      <nav className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:bottom-0 lg:w-20 bg-slate-950/40 backdrop-blur-xl border-t lg:border-r border-amber-500/10 flex lg:flex-col items-center justify-around lg:justify-center py-4 lg:py-8 z-50">
        <div className="hidden lg:flex flex-col items-center mb-auto">
          <button 
            onClick={() => logoInputRef.current?.click()}
            title={language === 'ar' ? 'تغيير الشعار' : 'Change Logo'}
            className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20 mb-8 animate-float overflow-hidden border border-amber-500/30 group relative"
          >
            <img src={customLogo || "https://picsum.photos/seed/dubai-karat-logo/200/200"} alt="Logo" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
              <Scan size={16} className="text-white mb-1" />
              <span className="text-[8px] text-white font-bold uppercase">{language === 'ar' ? 'تغيير' : 'Edit'}</span>
            </div>
          </button>
        </div>
        
        <div className="flex lg:flex-col items-center gap-2 lg:gap-6">
          <button onClick={() => handleTabChange('dashboard')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'dashboard' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <LayoutDashboard size={24} />
            {activeTab === 'dashboard' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('premium')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'premium' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Crown size={24} />
            {activeTab === 'premium' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('inventory')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'inventory' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Package size={24} />
            {activeTab === 'inventory' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('zakat')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'zakat' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Scale size={24} />
            {activeTab === 'zakat' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('scan')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'scan' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Scan size={24} />
            {activeTab === 'scan' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('calculator')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'calculator' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Calculator size={24} />
            {activeTab === 'calculator' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('portfolio')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'portfolio' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Briefcase size={24} />
            {activeTab === 'portfolio' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('savings-plan')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'savings-plan' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Target size={24} />
            {activeTab === 'savings-plan' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('comparison')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'comparison' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Globe size={24} />
            {activeTab === 'comparison' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('design-ai')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'design-ai' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Sparkles size={24} />
            {activeTab === 'design-ai' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('rewards')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'rewards' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Award size={24} />
            {activeTab === 'rewards' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('souk')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'souk' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <MapPin size={24} />
            {activeTab === 'souk' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('quiz')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'quiz' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <HelpCircle size={24} />
            {activeTab === 'quiz' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('prediction')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'prediction' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Zap size={24} />
            {activeTab === 'prediction' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('alerts')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'alerts' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Bell size={24} />
            {activeTab === 'alerts' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('guide')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'guide' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <BookOpen size={24} />
            {activeTab === 'guide' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('chat')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'chat' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <MessageSquare size={24} />
            {activeTab === 'chat' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('characters')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'characters' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <Users size={24} />
            {activeTab === 'characters' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
          <button onClick={() => handleTabChange('call-history')} className={`p-3 rounded-2xl transition-all duration-300 group relative ${activeTab === 'call-history' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
            <History size={24} />
            {activeTab === 'call-history' && <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-full hidden lg:block" />}
          </button>
        </div>

        <div className="hidden lg:flex flex-col items-center mt-auto gap-6">
           <button onClick={() => { setLanguage(l => l === 'ar' ? 'en' : 'ar'); playClick(); }} className="p-3 text-slate-500 hover:text-amber-500 transition-colors">
             <Globe size={24} />
           </button>
           <button onClick={() => handleTabChange('settings')} className={`p-3 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 hover:text-slate-300'}`}>
             <Settings size={24} />
           </button>
        </div>
      </nav>

      <main className="lg:ml-20 pb-24 lg:pb-0 min-h-screen">
        <header className="p-6 flex justify-between items-center border-b border-amber-500/10 sticky top-0 bg-slate-950/60 backdrop-blur-xl z-40">
           <div className="flex items-center gap-4">
              <button 
                onClick={() => logoInputRef.current?.click()}
                className="lg:hidden w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-amber-500/30 group relative"
              >
                <img src={customLogo || "https://picsum.photos/seed/dubai-karat-logo/200/200"} alt="Logo" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Scan size={14} className="text-white" />
                </div>
              </button>
             <div>
               <h1 className="text-2xl font-bold gold-text serif tracking-tight">
                 Dubai Karat
               </h1>
               <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
                 {language === 'ar' ? 'الفخامة الرقمية' : 'Digital Luxury'}
               </p>
             </div>
           </div>
           <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end">
               <span className="text-sm font-bold tracking-tight">{userProfile.name}</span>
               <div className="flex items-center gap-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                 <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">{userProfile.tier}</span>
               </div>
             </div>
             <button 
               onClick={() => avatarInputRef.current?.click()}
               title={language === 'ar' ? 'تغيير الصورة الشخصية' : 'Change Profile Picture'}
               className="w-12 h-12 rounded-2xl border border-amber-500/30 p-1 bg-slate-900 shadow-lg group cursor-pointer hover:border-amber-500 transition-all relative overflow-hidden"
             >
               <img src={userProfile.avatar} alt="User Avatar" className="w-full h-full rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" />
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                 <Scan size={16} className="text-white mb-1" />
                 <span className="text-[8px] text-white font-bold uppercase">{language === 'ar' ? 'تغيير' : 'Edit'}</span>
               </div>
             </button>
           </div>
        </header>
        <GoldNewsTicker language={language} />

        <div className="p-6 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              {/* Dubai Welcome Banner */}
              <div className="relative h-48 md:h-64 rounded-[2rem] overflow-hidden group mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80" 
                  alt="Dubai Skyline" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-center p-8 md:p-12">
                  <h2 className="text-3xl md:text-5xl font-bold serif mb-2">
                    {language === 'ar' ? 'أهلاً بك في مدينة الذهب' : 'Welcome to the City of Gold'}
                  </h2>
                  <p className="text-slate-300 max-w-md text-sm md:text-base leading-relaxed">
                    {language === 'ar' 
                      ? 'اكتشف أحدث أسعار الذهب والتحليلات الذكية في قلب دبي.' 
                      : 'Discover the latest gold prices and smart analytics in the heart of Dubai.'}
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 flex gap-3">
                  <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-widest">
                    Live Market
                  </div>
                </div>
              </div>

              {/* Market Insight & Featured Collection */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                <div className="glass-card rounded-[2.5rem] overflow-hidden group border border-amber-500/10 hover:border-amber-500/30 transition-all">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={marketAnalysisImage || "https://picsum.photos/seed/gold-bars/800/400"} 
                      alt="Market Insight" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        onClick={() => marketImageInputRef.current?.click()}
                        className="px-6 py-3 bg-amber-500 text-slate-950 rounded-xl font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform"
                      >
                        <Camera size={18} />
                        {language === 'ar' ? 'تحليل صورة' : 'Analyze Image'}
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl serif">
                        {language === 'ar' ? 'نظرة على السوق' : 'Market Insight'}
                      </h3>
                      <button 
                        onClick={() => setShowAnalysis(true)}
                        className="p-2 bg-amber-500/10 text-amber-500 rounded-lg hover:bg-amber-500 hover:text-slate-950 transition-all"
                      >
                        <TrendingUp size={16} />
                      </button>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {language === 'ar' 
                        ? 'تحليل يومي لاتجاهات أسعار الذهب العالمية وتأثيرها على السوق المحلي في دبي.' 
                        : 'Daily analysis of global gold price trends and their impact on the local Dubai market.'}
                    </p>
                  </div>
                </div>

                <div 
                  onClick={() => handleTabChange('premium')}
                  className="glass-card rounded-[2.5rem] overflow-hidden group border border-amber-500/10 hover:border-amber-500/30 transition-all cursor-pointer"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src="https://picsum.photos/seed/dubai-jewelry/800/400" 
                      alt="Featured Collection" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl serif">
                        {language === 'ar' ? 'مجموعة متميزة' : 'Featured Collection'}
                      </h3>
                      <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                        <Crown size={16} />
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {language === 'ar' 
                        ? 'استكشف أرقى تصاميم المجوهرات المستوحاة من تراث دبي العريق.' 
                        : 'Explore the finest jewelry designs inspired by Dubai\'s rich heritage.'}
                    </p>
                  </div>
                </div>
                
                <div className="glass-card rounded-[2.5rem] p-8 flex flex-col justify-center border border-amber-500/10 hover:border-amber-500/30 transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                      <TrendingUp className="text-amber-500" />
                    </div>
                    <h3 className="font-bold text-xl serif">
                      {language === 'ar' ? 'توقعات الأسعار' : 'Price Forecast'}
                    </h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {language === 'ar' 
                      ? 'تشير التوقعات إلى استقرار نسبي في الأسعار خلال الأسبوع القادم مع فرص استثمارية جيدة.' 
                      : 'Forecasts indicate relative price stability over the next week with good investment opportunities.'}
                  </p>
                  <button className="w-full py-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 rounded-xl font-bold text-xs uppercase tracking-widest transition-all">
                    {language === 'ar' ? 'عرض التقرير الكامل' : 'View Full Report'}
                  </button>
                </div>
              </div>
              {/* Portfolio Summary */}
              <div className="animate-in fade-in slide-in-from-top-4 duration-700">
                <PortfolioSummary 
                  language={language} 
                  currency={selectedCurrency} 
                  totalWeight={45.5} 
                  totalValue={12450} 
                  change24h={1.2} 
                />
              </div>

              {/* AI Gold Inspection */}
              <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                <GoldInspection language={language} />
              </div>

              {/* Filter & Sort Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-4 rounded-[2rem]">
                <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                  <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest mr-2">
                    <Filter size={14} className="text-amber-500" />
                    {language === 'ar' ? 'تصفية' : 'Filter'}
                  </div>
                  {['24K', '22K', '21K', '18K', '14K'].map(k => (
                      <button
                        key={k}
                        onClick={() => setKaratFilter(prev => 
                          prev.includes(k) ? prev.filter(i => i !== k) : [...prev, k]
                        )}
                        className={`px-5 py-2 rounded-2xl text-xs font-bold transition-all duration-300 border whitespace-nowrap ${
                          karatFilter.includes(k)
                            ? 'gold-gradient text-slate-950 border-transparent shadow-lg shadow-amber-500/20'
                            : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-amber-500/30'
                        }`}
                      >
                      {k}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <ArrowUpDown size={14} className="text-amber-500" />
                    {language === 'ar' ? 'ترتيب' : 'Sort'}
                  </div>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
                  >
                    <option value="karat">{language === 'ar' ? 'العيار' : 'Karat'}</option>
                    <option value="price">{language === 'ar' ? 'السعر' : 'Price'}</option>
                    <option value="change">{language === 'ar' ? 'التغير' : 'Change'}</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <Coins size={14} className="text-amber-500" />
                    {language === 'ar' ? 'العملة' : 'Currency'}
                  </div>
                  <select 
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value as any)}
                    className="bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 backdrop-blur-md"
                  >
                    <option value="AED">AED</option>
                    <option value="USD">USD</option>
                    <option value="SAR">SAR</option>
                    <option value="JPY">JPY</option>
                  </select>
                </div>
              </div>

              {/* Main Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredGoldPrices.map(({ key, karat, data }) => (
                  <PriceCard 
                    key={key}
                    label={`${karat} ${language === 'ar' ? 'قيراط' : 'Karat'}`}
                    data={data}
                    language={language}
                    currency={selectedCurrency}
                    onBuy={() => setTransactionModal({
                      isOpen: true,
                      type: 'buy',
                      assetName: `${karat}K Gold`,
                      currentPrice: data.buyPrice || data.price
                    })}
                    onSell={() => setTransactionModal({
                      isOpen: true,
                      type: 'sell',
                      assetName: `${karat}K Gold`,
                      currentPrice: data.sellPrice || data.price
                    })}
                  />
                ))}
              </div>

              {/* Market Pulse & News Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                <div className="lg:col-span-1">
                  <MarketSentiment language={language} sentiment="bullish" score={78} />
                </div>
                <div className="lg:col-span-2">
                  <MarketNews language={language} />
                </div>
              </div>

              {/* Savings Goals Section */}
              <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                <SavingsGoal language={language} currency={selectedCurrency} goals={savingsGoals} />
              </div>

              {/* Smart Buyer's Guide */}
              <div className="mt-12">
                <BuyersGuide language={language} />
              </div>

              {/* Investment Quiz Section */}
              <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <InvestmentQuiz language={language} />
              </div>

              {/* Smart Tips Section */}
              <div className="mt-12">
                <SmartTips language={language} />
              </div>

              {/* Showcase Video Generator */}
              <div className="mt-12">
                <ShowcaseVideoGenerator language={language} />
              </div>

              {/* Dubai Market Insights */}
              <div className="mt-12 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold serif gold-text">
                    {language === 'ar' ? 'رؤى سوق دبي' : 'Dubai Market Insights'}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                    <History size={14} />
                    {language === 'ar' ? 'تحديث مباشر' : 'Live Updates'}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {[
                    { 
                      title: language === 'ar' ? 'موسم الأعراس' : 'Wedding Season', 
                      desc: language === 'ar' ? 'ارتفاع الطلب على عيار 22 في أسواق ديرة.' : 'Increased demand for 22K in Deira markets.',
                      trend: 'up',
                      icon: <Crown size={20} className="text-amber-500" />
                    },
                    { 
                      title: language === 'ar' ? 'السياحة والذهب' : 'Tourism & Gold', 
                      desc: language === 'ar' ? 'نمو مبيعات السبائك الصغيرة بنسبة 12%.' : '12% growth in small bullion sales.',
                      trend: 'up',
                      icon: <Globe size={20} className="text-amber-500" />
                    },
                    { 
                      title: language === 'ar' ? 'توقعات الأسعار' : 'Price Forecast', 
                      desc: language === 'ar' ? 'استقرار متوقع لعيار 24 خلال الـ 48 ساعة القادمة.' : 'Expected stability for 24K in the next 48h.',
                      trend: 'stable',
                      icon: <LineChart size={20} className="text-amber-500" />
                    }
                  ].map((insight, i) => (
                    <div key={i} className="glass-card p-6 rounded-3xl border border-white/5 hover:border-amber-500/20 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-amber-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                          {insight.icon}
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-[8px] font-bold uppercase ${insight.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                          {insight.trend}
                        </div>
                      </div>
                      <h4 className="font-bold mb-2">{insight.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{insight.desc}</p>
                    </div>
                  ))}
                </div>
              </div>


              {/* Global Price Comparison */}
              <div className="mt-12">
                <PriceComparison 
                  language={language} 
                  currentDubaiPrice={filteredGoldPrices.find(p => p.karat === '24K')?.data.price || 250} 
                />
              </div>

              {/* Chart & Insights Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <RealTimeKaratChart 
                    language={language}
                    marketData={marketData}
                    currency={selectedCurrency}
                  />
                  
                  <div className="glass-card rounded-[2rem] p-1">
                    <GoldHistoryChart 
                      language={language} 
                      karat={chartKarat} 
                      currentPrice={filteredGoldPrices.find(p => p.key === `gold${chartKarat}`)?.data.price || marketData[`gold${chartKarat as keyof GoldMarketData}` as keyof GoldMarketData]?.price || 0} 
                      history={marketData[`gold${chartKarat as keyof GoldMarketData}` as keyof GoldMarketData]?.history}
                      currency={selectedCurrency}
                      onKaratChange={(k) => setChartKarat(k)}
                    />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <KaratComparisonGrid 
                        language={language}
                        currency={selectedCurrency}
                        marketData={marketData}
                      />
                    </div>
                    <div className="lg:col-span-1">
                      <CurrencyConverter 
                        language={language}
                        exchangeRates={marketData.exchangeRates}
                      />
                    </div>
                  </div>
                  
                  <div className="glass-card rounded-[2rem] p-8">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="font-bold text-xl serif">{language === 'ar' ? 'تحركات الذهب المباشرة' : 'Live Gold Movements'}</h3>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">{language === 'ar' ? 'آخر 24 ساعة' : 'Last 24 hours'}</p>
                      </div>
                    </div>
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={marketData.gold24K.history}>
                          <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Area 
                            type="monotone" 
                            dataKey="price" 
                            stroke="#D4AF37" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorPrice)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glass-card rounded-[2rem] p-8 space-y-6">
                    <h3 className="font-bold text-xl serif flex items-center gap-3">
                      <Zap size={24} className="text-amber-500" />
                      {language === 'ar' ? 'رؤية السوق' : 'Market Insights'}
                    </h3>
                    <div className="space-y-4">
                      <div className="p-5 bg-slate-950/50 rounded-2xl border border-amber-500/10">
                        <p className="text-[10px] font-bold text-amber-500 mb-2 uppercase tracking-widest">{language === 'ar' ? 'تنبيه السعر' : 'Price Alert'}</p>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {language === 'ar' 
                            ? 'سعر الذهب اليوم مرتفع بنسبة 1.57% مقارنة بالأسبوع الماضي.' 
                            : 'Gold prices today are up 1.57% compared to last week.'}
                        </p>
                      </div>
                      <div className="p-5 bg-slate-950/50 rounded-2xl border border-slate-800">
                        <p className="text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-widest">{language === 'ar' ? 'عوامل مؤثرة' : 'Key Factors'}</p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {language === 'ar'
                            ? 'تتأثر الأسعار حالياً بالتوترات الجيوسياسية في أوروبا والشرق الأوسط، مما يدفع المستثمرين نحو الملاذات الآمنة.'
                            : 'Prices are currently influenced by geopolitical tensions in Europe and the Middle East, driving investors toward safe havens.'}
                        </p>
                      </div>
                      <button 
                        onClick={() => setShowAnalysis(true)}
                        className="w-full py-4 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 border border-amber-500/20"
                      >
                         {language === 'ar' ? 'عرض التحليل الكامل' : 'View Full Analysis'}
                         <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 flex flex-col h-[calc(100vh-200px)]">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                <div 
                  className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded-2xl transition-all"
                  onClick={() => setViewingCharacterId(selectedCharacter)}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden border border-white/5 shadow-inner">
                    {userProfile.characterCustomizations[selectedCharacter]?.customAvatar ? (
                      <img src={userProfile.characterCustomizations[selectedCharacter].customAvatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">{CHARACTERS.find(c => c.id === selectedCharacter)?.icon}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold">
                      {userProfile.characterCustomizations[selectedCharacter]?.customName || 
                        (language === 'ar' ? CHARACTERS.find(c => c.id === selectedCharacter)?.name.ar : CHARACTERS.find(c => c.id === selectedCharacter)?.name.en)}
                    </h3>
                    <p className="text-[10px] text-slate-500">
                      {userProfile.characterCustomizations[selectedCharacter]?.archetypeId === 'custom' && userProfile.characterCustomizations[selectedCharacter]?.customArchetype?.name
                        ? userProfile.characterCustomizations[selectedCharacter].customArchetype?.name
                        : (language === 'ar' ? CHARACTERS.find(c => c.id === selectedCharacter)?.role.ar : CHARACTERS.find(c => c.id === selectedCharacter)?.role.en)}
                    </p>
                  </div>
                  <Info size={14} className="text-slate-600 ml-2" />
                </div>
                <div className="flex gap-2 items-center">
                   <button 
                    onClick={() => handleTabChange('characters')}
                    className="p-2 bg-slate-800 text-slate-400 rounded-xl hover:bg-slate-700 transition-all flex items-center gap-2"
                    title={language === 'ar' ? 'عرض جميع الخبراء' : 'View all experts'}
                   >
                     <Users size={18} />
                   </button>
                   <button 
                    onClick={() => setIsLiveConsultationOpen(true)}
                    className="p-2 bg-amber-500/10 text-amber-500 rounded-xl hover:bg-amber-500/20 transition-all flex items-center gap-2 mr-2"
                   >
                     <Video size={18} />
                     <span className="text-[10px] font-bold uppercase tracking-widest hidden md:block">
                       {language === 'ar' ? 'استشارة مرئية' : 'Video Call'}
                     </span>
                   </button>
                   <div className="flex gap-1">
                    {CHARACTERS.slice(0, 5).map(char => (
                      <button 
                        key={char.id} 
                        onClick={() => setSelectedCharacter(char.id)} 
                        onDoubleClick={() => setViewingCharacterId(char.id)}
                        title={language === 'ar' ? char.name.ar : char.name.en} 
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${selectedCharacter === char.id ? 'bg-amber-500 scale-110 shadow-lg shadow-amber-500/20' : 'bg-slate-800 hover:bg-slate-700'}`}
                      >
                        <span className="text-sm">{char.icon}</span>
                      </button>
                    ))}
                   </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                      <MessageCircle size={32} className="text-slate-400" />
                    </div>
                    <p className="text-slate-400 max-w-xs">{language === 'ar' ? 'ابدأ المحادثة مع خبرائنا حول سوق الذهب' : 'Start a conversation with our experts about the gold market'}</p>
                  </div>
                )}
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl relative group ${m.role === 'user' ? 'bg-amber-500 text-slate-950 font-medium' : 'bg-slate-800 text-slate-100 border border-slate-700'}`}>
                      {m.content}
                      {m.role === 'assistant' && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-700/50">
                          <button 
                            onClick={() => handleSpeak(m.content)}
                            className="p-1.5 hover:text-amber-500 transition-colors flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider"
                            title={language === 'ar' ? 'قراءة الرد' : 'Read response'}
                          >
                            <Volume2 size={14} />
                            {language === 'ar' ? 'استماع' : 'Listen'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                      <Loader2 className="animate-spin text-amber-500" size={18} />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 bg-slate-950/50 backdrop-blur-sm border-t border-slate-800">
                {isSpeaking && (
                  <div className="flex items-center gap-2 mb-3 px-2 animate-pulse">
                    <AudioLines size={14} className="text-amber-500" />
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">
                      {language === 'ar' ? 'جاري القراءة...' : 'Speaking...'}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                   <button 
                    onClick={() => setUserProfile(prev => ({ ...prev, voiceEnabled: !prev.voiceEnabled }))}
                    className={`p-3 rounded-xl border transition-all ${userProfile.voiceEnabled ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                    title={language === 'ar' ? 'تفعيل/تعطيل الصوت' : 'Toggle Voice'}
                   >
                     {userProfile.voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                   </button>
                   <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={language === 'ar' ? 'اسأل عن الأسعار، التحليل، أو النصائح...' : 'Ask about prices, analysis, or advice...'}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500/50 transition-colors"
                   />
                   <button 
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isTyping}
                    className="p-3 bg-amber-500 text-slate-950 rounded-xl hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-amber-500/20"
                   >
                     <Send size={20} />
                   </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scan' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <JewelryInspector language={language} onAnalysisComplete={handleInspectionResult} />
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <GoldCalculator 
                language={language} 
                currency={selectedCurrency}
                region={userProfile.preferredRegion}
                pricePerGram24K={filteredGoldPrices.find(p => p.key === 'gold24K')?.data.price || marketData.gold24K.price}
                onOpenTransaction={handleOpenTransaction}
              />
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="py-8">
              <Portfolio 
                language={language}
                currency={selectedCurrency}
                purchases={userProfile.purchases}
                marketData={marketData}
                onAddPurchase={handleAddPurchase}
                onDeletePurchase={handleDeletePurchase}
              />
            </div>
          )}

          {activeTab === 'savings-plan' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <GoldSavingsPlan 
                language={language}
                currency={selectedCurrency}
                marketData={marketData}
              />
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className="py-8">
              <MarketComparison 
                language={language}
                currency={selectedCurrency}
                marketData={marketData}
              />
            </div>
          )}

          {activeTab === 'design-ai' && (
            <div className="py-8">
              <JewelryDesignAI 
                language={language}
              />
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="py-8">
              <RewardsTab 
                language={language}
                userProfile={userProfile}
              />
            </div>
          )}

          {activeTab === 'souk' && (
            <div className="py-8">
              <GoldSoukNavigator 
                language={language}
              />
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="py-8">
              <InvestmentQuiz 
                language={language}
                onEarnPoints={handleEarnPoints}
              />
            </div>
          )}

          {activeTab === 'prediction' && (
            <div className="py-8">
              <PricePredictionPro 
                language={language}
                marketData={marketData}
              />
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="py-8">
              <PriceAlerts 
                language={language}
                alerts={alerts}
                onAddAlert={handleAddAlert}
                onToggleAlert={handleToggleAlert}
                onDeleteAlert={handleDeleteAlert}
                triggeredAlerts={triggeredAlerts}
                currency={selectedCurrency}
                currentPrices={Object.fromEntries(
                  filteredGoldPrices.map(p => [`gold${p.karat}`, p.data.price])
                )}
              />
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <GoldGuide language={language} />
            </div>
          )}

          {activeTab === 'premium' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <PremiumCollection 
                language={language} 
                items={inventoryItems}
                currency={selectedCurrency}
                onUpdateItem={handleUpdateInventoryItem}
              />
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <InventoryManager 
                language={language}
                currency={selectedCurrency}
                items={inventoryItems}
                onAddItem={handleAddInventoryItem}
                onUpdateItem={handleUpdateInventoryItem}
                onDeleteItem={handleDeleteInventoryItem}
              />
            </div>
          )}

          {activeTab === 'zakat' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <GoldZakatCalculator 
                language={language}
                marketData={marketData}
                currency={selectedCurrency}
              />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <SettingsTab 
                language={language}
                userProfile={userProfile}
                onLanguageChange={setLanguage}
                onCurrencyChange={setSelectedCurrency}
                onSpeechRateChange={(rate) => setUserProfile(prev => ({ ...prev, speechRate: rate }))}
                onVoiceToggle={(enabled) => setUserProfile(prev => ({ ...prev, voiceEnabled: enabled }))}
                onGlobalVoiceChange={(voice) => setUserProfile(prev => ({ ...prev, globalVoice: voice }))}
                selectedCurrency={selectedCurrency}
              />
            </div>
          )}

          {activeTab === 'characters' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <CharacterGallery 
                language={language}
                onViewProfile={(id) => setViewingCharacterId(id)}
                selectedCharacterId={selectedCharacter}
              />
            </div>
          )}

          {activeTab === 'call-history' && (
            <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <CallHistory 
                history={userProfile.callHistory}
                language={language}
                onClearHistory={handleClearCallHistory}
                onDeleteCall={handleDeleteCall}
              />
            </div>
          )}
        </div>
      </main>

      {/* Notifications Toast */}
      {isLiveConsultationOpen && (
        <LiveConsultation 
          language={language}
          characterId={selectedCharacter}
          voice={userProfile.globalVoice || CHARACTERS.find(c => c.id === selectedCharacter)?.voice}
          marketContext={marketData}
          userProfile={userProfile}
          onClose={() => setIsLiveConsultationOpen(false)}
          onCallEnd={handleCallEnd}
        />
      )}

      {viewingCharacterId && (
        <CharacterProfile 
          character={CHARACTERS.find(c => c.id === viewingCharacterId)!}
          language={language}
          settings={userProfile.characterCustomizations[viewingCharacterId] || { style: 'formal', archetypeId: 'default' }}
          onUpdateSettings={(settings) => {
            setUserProfile(prev => ({
              ...prev,
              characterCustomizations: {
                ...prev.characterCustomizations,
                [viewingCharacterId]: settings
              }
            }));
          }}
          onClose={() => setViewingCharacterId(null)}
          onSelect={() => {
            setSelectedCharacter(viewingCharacterId);
            setViewingCharacterId(null);
            playClick();
          }}
          isSelected={selectedCharacter === viewingCharacterId}
        />
      )}
      <div className="fixed top-24 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`pointer-events-auto min-w-[300px] p-4 rounded-2xl shadow-2xl border flex items-center gap-3 animate-in slide-in-from-right-full duration-300 ${n.type === 'success' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-amber-500 text-slate-950 border-amber-400'}`}>
            {n.type === 'success' ? <CheckCircle2 size={20} /> : <Bell size={20} />}
            <p className="text-sm font-bold">{n.message}</p>
          </div>
        ))}
      </div>

      {/* Transaction Modal */}
      <TransactionModal 
        isOpen={transactionModal.isOpen}
        onClose={() => setTransactionModal(prev => ({ ...prev, isOpen: false }))}
        type={transactionModal.type}
        assetName={transactionModal.assetName}
        currentPrice={transactionModal.currentPrice}
        language={language}
        currency={selectedCurrency}
        onConfirm={handleTransactionConfirm}
      />
    </div>
      </ErrorBoundary>
    </FirebaseProvider>
  );
};

// Error Fix: Adding the missing default export for the App component
export default App;
