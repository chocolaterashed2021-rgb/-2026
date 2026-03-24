import React from 'react';
import { motion } from 'motion/react';
import { Users, MessageCircle, Heart, Share2, Plus, TrendingUp, UserPlus, Info, Zap } from 'lucide-react';

const CommunityUI: React.FC = () => {
  const topTraders = [
    { name: 'أحمد المنصوري', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed', profit: '+24.5%', rank: 1 },
    { name: 'سارة دبي', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara', profit: '+18.2%', rank: 2 },
    { name: 'خالد المستثمر', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled', profit: '+15.8%', rank: 3 },
  ];

  const posts = [
    { user: 'أحمد المنصوري', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed', time: 'منذ ساعة', content: 'هل تتوقعون وصول سعر الذهب لـ 2500 دولار قبل نهاية الشهر؟ 🤔', likes: 124, comments: 45, trend: 'up' },
    { user: 'سارة دبي', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sara', time: 'منذ 3 ساعات', content: 'اشتريت اليوم سبيكة 50 جرام من سوق الذهب، السعر كان ممتاز جداً! 😍💎', likes: 89, comments: 12, trend: 'up' },
    { user: 'خالد المستثمر', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled', time: 'منذ 6 ساعات', content: 'تحليل فني سريع: الذهب يواجه مقاومة قوية عند مستوى 2380، الحذر مطلوب. 📉', likes: 210, comments: 67, trend: 'down' },
  ];

  return (
    <div className="min-h-screen bg-[#05070A] pb-24 text-white p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold serif gold-text">مجتمع دبي الذكي</h1>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black"
        >
          <Plus size={24} />
        </motion.button>
      </header>

      {/* Top Traders Section */}
      <section className="mb-8 overflow-x-auto no-scrollbar">
        <h3 className="font-bold text-sm text-gray-400 mb-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-[#D4AF37]" /> أفضل المتداولين (Top Traders)
        </h3>
        <div className="flex gap-4 pb-2">
          {topTraders.map((trader, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-[2rem] p-4 border-white/5 flex flex-col items-center min-w-[140px] relative"
            >
              <div className="absolute top-2 right-2 w-6 h-6 rounded-full gold-gradient text-black flex items-center justify-center text-[10px] font-bold">
                {trader.rank}
              </div>
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 overflow-hidden mb-3">
                <img src={trader.avatar} alt={trader.name} referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-[10px] font-bold text-center mb-1">{trader.name}</h4>
              <p className="text-xs font-bold text-green-500">{trader.profit}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Community Stats */}
      <section className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'أعضاء', value: '12.5K', icon: Users, color: 'text-blue-400' },
          { label: 'نشط الآن', value: '1.2K', icon: Zap, color: 'text-green-500' },
          { label: 'نقاشات', value: '450', icon: MessageCircle, color: 'text-[#D4AF37]' },
        ].map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-4 border-white/5 flex flex-col items-center text-center">
            <stat.icon size={18} className={`${stat.color} mb-2`} />
            <p className="text-sm font-bold">{stat.value}</p>
            <p className="text-[8px] text-gray-500 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Posts Feed */}
      <section className="space-y-6">
        <h3 className="font-bold text-sm text-gray-400 mb-4">آخر المشاركات</h3>
        {posts.map((post, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-3xl p-6 border-white/5 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <img src={post.avatar} alt={post.user} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">{post.user}</h4>
                  <p className="text-[10px] text-gray-500">{post.time}</p>
                </div>
              </div>
              <button className="p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-xl transition-all">
                <UserPlus size={18} />
              </button>
            </div>
            
            <p className="text-sm text-gray-200 leading-relaxed mb-6">{post.content}</p>
            
            <div className="flex justify-between items-center pt-4 border-t border-white/5">
              <div className="flex gap-6">
                <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-red-500 transition-colors">
                  <Heart size={16} />
                  {post.likes}
                </button>
                <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-[#D4AF37] transition-colors">
                  <MessageCircle size={16} />
                  {post.comments}
                </button>
              </div>
              <button className="p-2 text-gray-500 hover:text-white transition-colors">
                <Share2 size={16} />
              </button>
            </div>

            {/* Trend Indicator */}
            <div className={`absolute top-0 right-0 w-1 h-full ${post.trend === 'up' ? 'bg-green-500' : 'bg-red-500'} opacity-20`} />
          </motion.div>
        ))}
      </section>

      {/* Info Section */}
      <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-start">
        <Info size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] text-gray-500 leading-relaxed">
          نحن نشجع النقاشات البناءة والمحترمة. يرجى تجنب نشر توصيات استثمارية مضللة أو روابط غير آمنة. جميع المشاركات تعبر عن رأي أصحابها.
        </p>
      </div>
    </div>
  );
};

export default CommunityUI;
