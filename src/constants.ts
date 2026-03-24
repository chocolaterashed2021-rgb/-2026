export const UAE_GOLD_PRICES = {
  '24K': 512.22,
  '22K': 469.54,
  '21K': 448.20,
  '18K': 384.17,
  '14K': 298.80,
  '12K': 256.11,
  '10K': 213.43,
  '9K': 192.08,
  '8K': 170.74,
  '6K': 128.06,
  'OUNCE': 15931.93,
  'KILO': 512223.04,
  'COIN_24K': 4097.78,
  'COIN_21K': 3585.56,
  'BAR_2.5G': 1280.56,
  'SILVER': 3.15,
  'lastUpdated': '2026-03-24T08:35:00Z'
};

export const GLOBAL_GOLD_PRICES = {
  'USA': { '24K': 78.45, 'OUNCE': 2440.12, 'currency': 'USD' },
  'UK': { '24K': 62.12, 'OUNCE': 1932.45, 'currency': 'GBP' },
  'KSA': { '24K': 294.12, 'OUNCE': 9150.34, 'currency': 'SAR' },
  'KUWAIT': { '24K': 24.12, 'OUNCE': 750.34, 'currency': 'KWD' },
};

export const UAE_GOLD_BUY_PRICES = {
  '24K': 527.59,
  '22K': 483.62,
  '21K': 461.64,
  '18K': 395.69,
  '14K': 307.76,
  '12K': 263.79,
  '10K': 219.83,
  '9K': 197.85,
  '8K': 175.86,
  '6K': 131.90,
  'OUNCE': 16409.89,
  'KILO': 527589.73,
  'COIN_24K': 4220.72,
  'COIN_21K': 3693.13,
  'BAR_2.5G': 1318.97
};

export const GOLD_STATS_30D = {
  ounceHigh: 18447.33,
  ounceLow: 15484.78,
  karat21High: 518.96,
  karat21Low: 435.62
};

export const GOLD_NEWS = [
  {
    id: '1',
    title: 'توقعات بارتفاع أسعار الذهب في الإمارات مع نهاية الربع الأول',
    source: 'دبي الاقتصادية',
    time: 'منذ ساعتين',
    category: 'الإمارات',
    image: 'https://picsum.photos/seed/gold1/400/200'
  },
  {
    id: '2',
    title: 'Gold prices steady globally as investors await Fed meeting',
    source: 'Reuters',
    time: '3h ago',
    category: 'Global',
    image: 'https://picsum.photos/seed/gold2/400/200'
  },
  {
    id: '3',
    title: 'السعودية تعلن عن اكتشافات ذهب جديدة في منطقة المدينة المنورة',
    source: 'واس',
    time: 'منذ 5 ساعات',
    category: 'الخليج',
    image: 'https://picsum.photos/seed/gold3/400/200'
  }
];

export const LANGUAGES = [
  { code: 'ar', name: 'العربية', flag: '🇦🇪' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'المجانية',
    price: '0',
    period: 'شهر',
    icon: '🆓',
    color: 'text-gray-400',
    features: [
      'مشاهدة الأسعار اللحظية',
      'استخدام الحاسبة الأساسية',
      'أخبار السوق اليومية',
    ],
    notIncluded: [
      'AI Advisor المتقدم',
      'Auto Invest (الاستثمار التلقائي)',
      'تنبيهات ذكية مخصصة',
    ]
  },
  {
    id: 'basic',
    name: 'الأساسية',
    price: '29',
    period: 'شهر',
    icon: '🥈',
    color: 'text-slate-300',
    popular: false,
    features: [
      'كل مزايا الخطة المجانية',
      'AI Advisor (محدود)',
      'تنبيهات ذكية للأسعار',
      'رسوم بيانية متقدمة',
    ]
  },
  {
    id: 'pro',
    name: 'الاحترافية',
    price: '99',
    period: 'شهر',
    icon: '🥇',
    color: 'text-[#D4AF37]',
    popular: true,
    features: [
      'AI Advisor كامل 🤖',
      'Auto Invest 💼',
      'تحليلات متقدمة للسوق 📊',
      'إشعارات لحظية فورية',
      'تجربة بدون إعلانات',
    ]
  },
  {
    id: 'vip',
    name: 'VIP الملكية',
    price: '299',
    period: 'شهر',
    icon: '💎',
    color: 'text-blue-400',
    features: [
      'AI Auto Mode (إدارة المحفظة)',
      'توصيات حصرية من الخبراء',
      'دعم فني VIP على مدار الساعة',
      'إشارات سوق مباشرة (Live)',
      'أولوية تنفيذ العمليات',
    ]
  }
];

export const CURRENCY = 'درهم إماراتي';
