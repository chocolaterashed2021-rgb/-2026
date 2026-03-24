
export interface GoldPrice {
  price: number;
  buyPrice?: number;
  sellPrice?: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdate: string;
  history: { time: string; price: number }[];
}

export type Region = 'SA' | 'UAE' | 'KW' | 'QA' | 'OM' | 'BH';
export type Language = 'ar' | 'en';
export type Currency = 'AED' | 'SAR' | 'JPY' | 'USD';
export type AssistantCharacterId = 'layla' | 'omar' | 'khaled' | 'noura' | 'sarah' | 'zaid' | 'farid' | 'muna' | 'hassan' | 'yasmine';
export type AssetType = 'gold' | 'silver' | 'platinum' | 'diamond';
export type DialogueStyle = 'formal' | 'casual' | 'expert';
export type ArchetypeId = 'default' | 'wise_elder' | 'enthusiastic_newbie' | 'sarcastic_expert' | 'minimalist' | 'friendly_guide' | 'sharp_analyst' | 'empathetic_listener';

export interface ExchangeRates {
  AED_TO_JPY: number;
  SAR_TO_JPY: number;
  USD_TO_AED: number;
  AED_TO_SAR: number;
  USD_TO_SAR: number;
}

export interface CustomCharacterSettings {
  customName?: string;
  customAvatar?: string;
  style: DialogueStyle;
  archetypeId?: ArchetypeId | 'custom';
  customArchetype?: {
    name: string;
    description: string;
  };
  customVoice?: string;
  personalityTraits?: {
    sarcasm: number;
    formality: number;
    enthusiasm: number;
    brevity: number;
  };
}

export type SubscriptionTier = 'basic' | 'pro' | 'business';

export interface TierBenefit {
  id: string;
  label: { ar: string; en: string };
  included: boolean;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: { ar: string; en: string };
  price: { ar: string; en: string };
  benefits: TierBenefit[];
  color: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiry?: string;
}

export type NotificationChannel = 'in-app' | 'push' | 'email';
export type AlertType = 'target_price' | 'percent_change';

export interface PriceAlert {
  id: string;
  karat: string;
  region: Region;
  type: AlertType;
  targetValue: number;
  channels: NotificationChannel[];
  isActive: boolean;
  createdAt: string;
}

export interface CallHistoryItem {
  id: string;
  characterId: AssistantCharacterId;
  date: string;
  durationSeconds: number;
}

export interface PurchaseRecord {
  id: string;
  date: string;
  weight: number;
  karat: string;
  assetType: AssetType;
  pricePerGram: number;
  laborFee: number;
  totalPrice: number;
  notes?: string;
  specs?: {
    diamond?: DiamondSpecs;
    silver?: SilverSpecs;
  };
}

export interface UserProfile {
  name: string;
  storeName?: string;
  storeLogo?: string;
  avatar: string;
  preferredLanguage: Language;
  preferredRegion: Region;
  preferredCurrency: Currency;
  points: number;
  tier: SubscriptionTier;
  alerts: PriceAlert[];
  characterCustomizations: Record<string, CustomCharacterSettings>;
  voiceEnabled: boolean;
  globalVoice?: string;
  paymentMethods: PaymentMethod[];
  speechRate: number;
  callHistory: CallHistoryItem[];
  purchases: PurchaseRecord[];
}

export interface ElementalComposition {
  element: string;
  percentage: number;
  symbol: string;
}

export interface Annotation {
  label: string;
  description: string;
  box_2d: [number, number, number, number]; // [ymin, xmin, ymax, xmax] normalized 0-1000
  type: 'authenticity' | 'concern' | 'hallmark' | 'feature';
}

export interface InspectionResult {
  assetType: AssetType;
  purityEstimate: string;
  observations: string[];
  isLikelyGenuine: boolean;
  confidence: number;
  decisionLevel: 'high' | 'medium' | 'risk';
  fraudWarning?: string;
  condition?: string;
  recommendations?: string[];
  composition?: ElementalComposition[];
  annotations?: Annotation[];
  technicalSpecs?: {
    diamond?: DiamondSpecs;
    silver?: SilverSpecs;
    karat?: string;
    weight?: string;
    hallmarkFound?: boolean;
    accuracyLabel?: string;
  };
  estimatedValue?: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  characterId?: AssistantCharacterId;
}

export interface GoldMarketData {
  gold24K: GoldPrice;
  gold22K: GoldPrice;
  gold21K: GoldPrice;
  gold18K: GoldPrice;
  gold14K: GoldPrice;
  silver: GoldPrice;
  copper: GoldPrice;
  globalSpot?: number;
  exchangeRates: ExchangeRates;
}

export interface DiamondSpecs {
  carat: string;
  color: string;
  clarity: string;
  cut: string;
  stoneType: 'Natural' | 'Lab-Grown' | 'Moissanite' | 'Cubic Zirconia' | 'Other';
  lightPerformance: {
    brilliance: number;
    fire: number;
    scintillation: number;
  };
  inclusionsDetected: string[];
}

export interface SilverSpecs {
  hallmarkDetected: string;
  tarnishLevel: 'None' | 'Light' | 'Heavy';
  lusterScore: number;
  alloyEstimate: string;
}

export interface Character {
  id: AssistantCharacterId;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  expertise: { ar: string[]; en: string[] };
  bio: { ar: string; en: string };
  icon: string;
  color: string;
  voice: string;
}

export interface InventoryItem {
  id: string;
  name: { ar: string; en: string };
  description: { ar: string; en: string };
  price: number;
  image: string;
  stock: number;
  karat?: string;
  category: 'necklace' | 'bracelet' | 'ring' | 'set' | 'other';
  tag?: { ar: string; en: string };
}

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}
