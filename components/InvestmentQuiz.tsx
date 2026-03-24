
import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Award, ArrowRight, RotateCcw, Info, Star } from 'lucide-react';
import { Language } from '../types';

interface InvestmentQuizProps {
  language: Language;
  onComplete?: (score: number) => void;
}

interface Question {
  id: number;
  question: { ar: string; en: string };
  options: { ar: string; en: string }[];
  correctIndex: number;
  explanation: { ar: string; en: string };
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: { 
      ar: 'ما هو العيار الذي يعتبر "ذهب خالص" بنسبة 99.9%؟', 
      en: 'Which karat is considered "Pure Gold" at 99.9%?' 
    },
    options: [
      { ar: 'عيار 18', en: '18K' },
      { ar: 'عيار 21', en: '21K' },
      { ar: 'عيار 22', en: '22K' },
      { ar: 'عيار 24', en: '24K' }
    ],
    correctIndex: 3,
    explanation: { 
      ar: 'عيار 24 هو الذهب الخالص بنسبة 99.9%، وهو الأكثر ليونة ويستخدم غالباً في السبائك.', 
      en: '24K is 99.9% pure gold, it is the softest form and is mostly used for bullion bars.' 
    }
  },
  {
    id: 2,
    question: { 
      ar: 'لماذا يفضل المستثمرون شراء السبائك بدلاً من المشغولات الذهبية؟', 
      en: 'Why do investors prefer buying bullion over jewelry?' 
    },
    options: [
      { ar: 'لأنها أجمل', en: 'Because it looks better' },
      { ar: 'بسبب انخفاض رسوم المصنعية', en: 'Due to lower making charges (labor fees)' },
      { ar: 'لأنها أسهل في التنظيف', en: 'Because it is easier to clean' },
      { ar: 'لأنها لا تخضع للضريبة', en: 'Because it is tax-free' }
    ],
    correctIndex: 1,
    explanation: { 
      ar: 'السبائك الذهبية تحمل رسوم مصنعية أقل بكثير من المشغولات، مما يجعلها أفضل للاستثمار طويل الأمد.', 
      en: 'Gold bullion carries much lower making charges than jewelry, making it better for long-term investment.' 
    }
  },
  {
    id: 3,
    question: { 
      ar: 'ما هي ميزة شراء الذهب من دبي بالتحديد؟', 
      en: 'What is the specific advantage of buying gold in Dubai?' 
    },
    options: [
      { ar: 'الذهب هناك لونه مختلف', en: 'The gold color is different' },
      { ar: 'الإعفاء من ضريبة القيمة المضافة للسياح', en: 'VAT refund for tourists' },
      { ar: 'دبي هي المكان الوحيد الذي يبيع عيار 24', en: 'Dubai is the only place selling 24K' },
      { ar: 'الذهب في دبي أخف وزناً', en: 'Gold in Dubai is lighter' }
    ],
    correctIndex: 1,
    explanation: { 
      ar: 'دبي معروفة بكونها "مدينة الذهب" وتقدم استرداداً لضريبة القيمة المضافة للسياح، بالإضافة إلى الرقابة الصارمة على الجودة.', 
      en: 'Dubai is known as the "City of Gold" and offers VAT refunds for tourists, along with strict quality control.' 
    }
  },
  {
    id: 4,
    question: { 
      ar: 'ماذا يعني "التحوط" بالذهب؟', 
      en: 'What does "Hedging" with gold mean?' 
    },
    options: [
      { ar: 'تغطية الذهب بالبلاستيك', en: 'Covering gold with plastic' },
      { ar: 'استخدامه لحماية المحفظة من التضخم', en: 'Using it to protect a portfolio from inflation' },
      { ar: 'بيع الذهب بسرعة', en: 'Selling gold quickly' },
      { ar: 'شراء الذهب بالدين', en: 'Buying gold on credit' }
    ],
    correctIndex: 1,
    explanation: { 
      ar: 'يعتبر الذهب "ملاذاً آمناً" يستخدمه المستثمرون لحماية قيمة أموالهم عندما تنخفض قيمة العملات أو يرتفع التضخم.', 
      en: 'Gold is considered a "safe haven" used by investors to protect their wealth when currencies lose value or inflation rises.' 
    }
  }
];

const InvestmentQuiz: React.FC<InvestmentQuizProps> = ({ language, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);

  const isAr = language === 'ar';

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === QUESTIONS[currentStep].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score);
    }
  };

  const restartQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500">
            <HelpCircle size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold serif text-white">
              {isAr ? 'اختبار المستثمر الذكي' : 'Smart Investor Quiz'}
            </h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              {isAr ? 'تعلم واربح نقاطاً' : 'Learn & Earn Points'}
            </p>
          </div>
        </div>
        {!showResult && (
          <div className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest border border-white/5">
            {currentStep + 1} / {QUESTIONS.length}
          </div>
        )}
      </div>

      {!showResult ? (
        <div className="space-y-8 relative z-10">
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white leading-relaxed">
              {isAr ? QUESTIONS[currentStep].question.ar : QUESTIONS[currentStep].question.en}
            </h4>
            
            <div className="grid grid-cols-1 gap-3">
              {QUESTIONS[currentStep].options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrect = index === QUESTIONS[currentStep].correctIndex;
                
                let buttonClass = "p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group ";
                if (!isAnswered) {
                  buttonClass += "bg-slate-900/50 border-slate-800 hover:border-amber-500/50 hover:bg-amber-500/5 text-slate-300";
                } else {
                  if (isCorrect) {
                    buttonClass += "bg-emerald-500/10 border-emerald-500/50 text-emerald-500";
                  } else if (isSelected) {
                    buttonClass += "bg-rose-500/10 border-rose-500/50 text-rose-500";
                  } else {
                    buttonClass += "bg-slate-900/50 border-slate-800 text-slate-600 opacity-50";
                  }
                }

                return (
                  <button 
                    key={index} 
                    onClick={() => handleOptionSelect(index)}
                    disabled={isAnswered}
                    className={buttonClass}
                  >
                    <span className="text-sm font-medium">
                      {isAr ? option.ar : option.en}
                    </span>
                    {isAnswered && isCorrect && <CheckCircle2 size={18} />}
                    {isAnswered && isSelected && !isCorrect && <XCircle size={18} />}
                  </button>
                );
              })}
            </div>
          </div>

          {isAnswered && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="p-6 bg-amber-500/5 rounded-3xl border border-amber-500/10 flex items-start gap-4">
                <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500 shrink-0">
                  <Info size={18} />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">
                    {isAr ? 'هل تعلم؟' : 'Did you know?'}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isAr ? QUESTIONS[currentStep].explanation.ar : QUESTIONS[currentStep].explanation.en}
                  </p>
                </div>
              </div>

              <button 
                onClick={nextQuestion}
                className="w-full py-4 bg-amber-500 text-slate-950 rounded-2xl font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
              >
                {currentStep === QUESTIONS.length - 1 ? (isAr ? 'عرض النتيجة' : 'Show Result') : (isAr ? 'السؤال التالي' : 'Next Question')}
                <ArrowRight size={18} className={isAr ? 'rotate-180' : ''} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center space-y-8 py-8 relative z-10 animate-in zoom-in-95 duration-500">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mx-auto">
              <Award size={64} />
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center font-bold text-xl border-4 border-slate-950">
              {score}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-2xl font-bold text-white serif">
              {score === QUESTIONS.length 
                ? (isAr ? 'أداء مذهل! أنت خبير ذهب' : 'Amazing! You are a Gold Expert')
                : score >= QUESTIONS.length / 2 
                  ? (isAr ? 'عمل جيد! لديك معرفة قوية' : 'Good job! You have strong knowledge')
                  : (isAr ? 'بداية جيدة، استمر في التعلم' : 'Good start, keep learning')}
            </h4>
            <p className="text-sm text-slate-500">
              {isAr 
                ? `لقد أجبت على ${score} من أصل ${QUESTIONS.length} أسئلة بشكل صحيح.` 
                : `You answered ${score} out of ${QUESTIONS.length} questions correctly.`}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/5 max-w-xs mx-auto">
            <div className="text-center">
              <div className="flex items-center gap-1 text-amber-500 mb-1 justify-center">
                <Star size={16} fill="currentColor" />
                <span className="text-xl font-bold">+{score * 50}</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                {isAr ? 'نقاط مكتسبة' : 'Points Earned'}
              </p>
            </div>
          </div>

          <div className="flex gap-4 max-w-md mx-auto">
            <button 
              onClick={restartQuiz}
              className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} />
              {isAr ? 'إعادة الاختبار' : 'Restart Quiz'}
            </button>
            <button 
              className="flex-1 py-4 bg-amber-500 text-slate-950 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-amber-400 transition-all"
            >
              {isAr ? 'استبدال النقاط' : 'Redeem Points'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentQuiz;
