
import React from 'react';
import { BookOpen, CheckCircle2, ShieldCheck, TrendingUp, AlertTriangle, Store, ChevronRight, Info } from 'lucide-react';
import { Language } from '../types';

interface GoldGuideProps {
  language: Language;
}

const GoldGuide: React.FC<GoldGuideProps> = ({ language }) => {
  const isAr = language === 'ar';

  const content = {
    title: isAr ? 'الدليل الشامل لشراء الذهب في 5 خطوات' : 'Comprehensive Guide to Buying Gold in 5 Steps',
    intro: isAr 
      ? 'شراء الذهب خطوة مهمة في بناء الثروة على المدى الطويل. لتضمن أن استثمارك آمن وذكي، اتبع هذا الدليل المفصل المكون من 5 خطوات:'
      : 'Buying gold is an important step in long-term wealth building. To ensure your investment is safe and smart, follow this detailed 5-step guide:',
    steps: [
      {
        id: 1,
        icon: <TrendingUp className="text-amber-500" />,
        title: isAr ? '1. اختر منتجك: ما هو الشكل الأنسب لاستثمارك؟' : '1. Choose Your Product: What is the best form for your investment?',
        desc: isAr 
          ? 'الذهب يأتي بأشكال مختلفة، واختيار الشكل المناسب يعتمد على أهدافك الاستثمارية وميزانيتك.'
          : 'Gold comes in different forms, and choosing the right one depends on your investment goals and budget.',
        items: [
          {
            label: isAr ? 'السبائك الذهبية' : 'Gold Bullion',
            text: isAr 
              ? 'الخيار الأمثل للمستثمرين الجادين. تأتي بأوزان مختلفة (من 1 جرام إلى 1 كيلوغرام فأكثر). تتميز بأن سعرها قريب من سعر الذهب العالمي.'
              : 'The ideal choice for serious investors. Comes in various weights (1g to 1kg+). Prices are close to the global spot price.'
          },
          {
            label: isAr ? 'العملات الذهبية' : 'Gold Coins',
            text: isAr 
              ? 'خيار رائع للمبتدئين. تتميز بسهولة بيعها وشرائها، وغالباً ما يكون عليها تصميمات جذابة.'
              : 'A great choice for beginners. Easy to buy and sell, often featuring attractive designs.'
          },
          {
            label: isAr ? 'الحلي والمجوهرات' : 'Jewelry',
            text: isAr 
              ? 'غير مناسب كاستثمار بحت. سعرها يشمل تكلفة التصنيع (الصنعة) والتي قد تصل إلى 20% أو أكثر، ولا تسترد عند البيع.'
              : 'Not suitable for pure investment. Prices include manufacturing costs (making charges) which can reach 20%+, not recoverable upon sale.'
          }
        ],
        tip: isAr 
          ? 'للمبتدئين، ابدأ بشراء العملات الذهبية أو السبائك الصغيرة (مثل 5 أو 10 جرامات) لتتعلم السوق.'
          : 'For beginners, start by buying gold coins or small bars (like 5 or 10 grams) to learn the market.'
      },
      {
        id: 2,
        icon: <ShieldCheck className="text-amber-500" />,
        title: isAr ? '2. تحقق من منتجك: تأكد من نقاء الذهب وأصالته' : '2. Verify Your Product: Ensure Purity and Authenticity',
        desc: isAr 
          ? 'بمجرد اختيار المنتج، يجب التأكد من جودته قبل الشراء.'
          : 'Once you choose a product, ensure its quality before purchasing.',
        items: [
          {
            label: isAr ? 'الدمغة والأختام' : 'Hallmarks and Stamps',
            text: isAr 
              ? 'ابحث عن الأختام المحفورة التي تحدد النقاء (مثل 999.9 لعيار 24)، الوزن، واسم المصنع.'
              : 'Look for engraved stamps specifying purity (e.g., 999.9 for 24K), weight, and manufacturer name.'
          },
          {
            label: isAr ? 'الشراء من محلات موثوقة' : 'Buy from Trusted Shops',
            text: isAr 
              ? 'اعتمد على محلات الذهب المعروفة والمرخصة. اسأل دائماً عن فاتورة الشراء الرسمية.'
              : 'Rely on well-known and licensed gold shops. Always ask for an official purchase invoice.'
          }
        ]
      },
      {
        id: 3,
        icon: <CheckCircle2 className="text-amber-500" />,
        title: isAr ? '3. قم بتقييم التكاليف: افهم هيكل الأسعار' : '3. Evaluate Costs: Understand the Price Structure',
        desc: isAr 
          ? 'سعر الذهب ليس مجرد رقم واحد. عليك فهم مكونات السعر الذي ستدفعه.'
          : 'The price of gold is not just a single number. You must understand the components of the price you pay.',
        items: [
          {
            label: isAr ? 'السعر الفوري (Spot Price)' : 'Spot Price',
            text: isAr 
              ? 'هو السعر العالمي للأونصة من الذهب الخالص في البورصات العالمية.'
              : 'The global price per ounce of pure gold on international exchanges.'
          },
          {
            label: isAr ? 'السبريد (Spread)' : 'The Spread',
            text: isAr 
              ? 'الفرق بين سعر البيع وسعر الشراء. كلما كان المنتج أبسط، كان السبريد أصغر.'
              : 'The difference between buying and selling prices. Simpler products usually have smaller spreads.'
          }
        ],
        tip: isAr 
          ? 'قاعدة ذهبية: اسأل البائع عن سعر البيع والشراء في نفس اللحظة. الفرق بينهما هو التكلفة الفعلية.'
          : 'Golden Rule: Ask the seller for both buy and sell prices at the same moment. The difference is your actual cost.'
      },
      {
        id: 4,
        icon: <AlertTriangle className="text-amber-500" />,
        title: isAr ? '4. تعرف على ضغط المبيعات: كن مستثمراً واعياً' : '4. Recognize Sales Pressure: Be a Conscious Investor',
        desc: isAr 
          ? 'قد تواجه بائعين يحاولون دفعك لشراء منتجات معينة تخدم مصلحتهم.'
          : 'You may encounter sellers trying to push specific products that serve their interests.',
        items: [
          {
            label: isAr ? 'المنتجات النادرة' : 'Rare Products',
            text: isAr 
              ? 'احذر من إقناعك بشراء عملات "نادرة" بأسعار مرتفعة. ركز على قيمة الذهب نفسه.'
              : 'Beware of being convinced to buy "rare" coins at high prices. Focus on the value of the gold itself.'
          },
          {
            label: isAr ? 'العروض المحدودة' : 'Limited Offers',
            text: isAr 
              ? 'لا تتعجل. الذهب سلعة عالمية، والعروض الحقيقية نادرة. قارن الأسعار دائماً.'
              : 'Do not rush. Gold is a global commodity; real "special offers" are rare. Always compare prices.'
          }
        ]
      },
      {
        id: 5,
        icon: <Store className="text-amber-500" />,
        title: isAr ? '5. تحقق من البائع: اختر شريكاً موثوقاً' : '5. Verify the Seller: Choose a Trusted Partner',
        desc: isAr 
          ? 'سمعة البائع هي أهم ضمان لك.'
          : 'The seller\'s reputation is your most important guarantee.',
        items: [
          {
            label: isAr ? 'التراخيص والشفافية' : 'Licenses and Transparency',
            text: isAr 
              ? 'تأكد أن المحل مرخص. البائع الجيد سيكون واضحاً بشأن الأسعار وسيقدم فاتورة مفصلة.'
              : 'Ensure the shop is licensed. A good seller will be clear about prices and provide a detailed invoice.'
          }
        ]
      }
    ],
    careTitle: isAr ? 'دليل العناية بالمجوهرات' : 'Jewelry Care Guide',
    careIntro: isAr 
      ? 'حافظ على بريق مجوهراتك لتدوم طويلاً من خلال اتباع هذه النصائح البسيطة:'
      : 'Keep your jewelry sparkling for a long time by following these simple tips:',
    careTips: [
      {
        title: isAr ? 'التنظيف الدوري' : 'Regular Cleaning',
        desc: isAr ? 'استخدم الماء الدافئ وصابوناً خفيفاً مع فرشاة ناعمة جداً.' : 'Use warm water and mild soap with a very soft brush.'
      },
      {
        title: isAr ? 'التخزين الصحيح' : 'Proper Storage',
        desc: isAr ? 'احفظ كل قطعة في كيس قماشي منفصل لتجنب الخدوش.' : 'Store each piece in a separate cloth bag to avoid scratches.'
      },
      {
        title: isAr ? 'تجنب الكيماويات' : 'Avoid Chemicals',
        desc: isAr ? 'انزع مجوهراتك عند استخدام العطور أو مواد التنظيف.' : 'Remove jewelry when using perfumes or cleaning materials.'
      }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative glass-card rounded-[3rem] p-10 md:p-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full -mr-48 -mt-48 blur-3xl animate-pulse" />
        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/20">
            <BookOpen size={16} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">
              {isAr ? 'دليل المستثمر' : 'Investor Guide'}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white serif leading-tight tracking-tight">
            {content.title}
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            {content.intro}
          </p>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 gap-8">
        {content.steps.map((step, idx) => (
          <div 
            key={step.id} 
            className="glass-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group hover:border-amber-500/30 transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-amber-500/10 transition-all" />
            
            <div className="flex flex-col md:flex-row gap-10 relative z-10">
              <div className="shrink-0">
                <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-500/20 text-slate-950">
                  {React.cloneElement(step.icon as React.ReactElement, { size: 32, className: 'text-slate-950' })}
                </div>
              </div>
              
              <div className="space-y-8 flex-1">
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-white serif tracking-tight">
                    {step.title}
                  </h2>
                  <p className="text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {step.items.map((item, i) => (
                    <div key={i} className="p-6 bg-slate-950/50 rounded-3xl border border-slate-800/50 hover:border-amber-500/20 transition-all">
                      <h4 className="text-amber-500 font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                        <div className="w-1 h-1 bg-amber-500 rounded-full" />
                        {item.label}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {step.tip && (
                  <div className="flex items-start gap-4 p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl">
                    <Info size={20} className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 italic leading-relaxed">
                      <span className="font-bold text-amber-500 not-italic mr-1">{isAr ? 'نصيحة:' : 'Tip:'}</span>
                      {step.tip}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Jewelry Care Section */}
      <div className="glass-card rounded-[3rem] p-10 md:p-16 border border-white/5 space-y-10">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-white serif">{content.careTitle}</h2>
          <p className="text-slate-400">{content.careIntro}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.careTips.map((tip, i) => (
            <div key={i} className="space-y-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-bold text-white">{tip.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="glass-card rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500/5 blur-3xl" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h3 className="text-2xl md:text-3xl font-bold text-white serif">
            {isAr ? 'جاهز للبدء في رحلتك الاستثمارية؟' : 'Ready to start your investment journey?'}
          </h3>
          <p className="text-slate-400">
            {isAr 
              ? 'استخدم أدواتنا المتقدمة لمراقبة الأسعار، حساب النقاء، والتواصل مع خبرائنا.'
              : 'Use our advanced tools to monitor prices, calculate purity, and connect with our experts.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="px-8 py-4 gold-gradient text-slate-950 rounded-2xl font-bold shadow-xl shadow-amber-500/20 hover:opacity-90 transition-all flex items-center gap-2">
              {isAr ? 'ابدأ التداول الآن' : 'Start Trading Now'}
              <ChevronRight size={20} className={isAr ? 'rotate-180' : ''} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldGuide;
