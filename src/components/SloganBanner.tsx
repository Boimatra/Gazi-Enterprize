import { motion } from 'motion/react';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/transportData';

interface SloganBannerProps {
  onOpenQuickPopout: () => void;
}

export function SloganBanner({ onOpenQuickPopout }: SloganBannerProps) {
  return (
    <section
      aria-label="গাজী এন্টারপ্রাইজের মূল স্লোগান ও অঙ্গীকার"
      className="relative bg-[#0B1F38] text-white border-y border-white/10 overflow-hidden"
    >
      {/* Subtle animated highway speed streak */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F28C28] to-transparent w-1/2 animate-highway-stream opacity-80"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F28C28] mb-2">
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>আমাদের হৃদয়ের অঙ্গীকার · {BUSINESS_INFO.banglaName}</span>
            </div>

            <h2
              className="font-display font-bold text-xl sm:text-3xl text-white leading-snug mb-2.5"
              style={{ textWrap: 'balance' }}
            >
              “{BUSINESS_INFO.primaryTagline} {BUSINESS_INFO.supportingTagline}”
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              একটি সংসারের আসবাব মানে বছরের পর বছর ধরে জমানো স্মৃতি, আর একজন ব্যবসায়ীর পণ্য মানে তার ঘাম ঝরানো পরিশ্রম। সেই আস্থা আর ভালোবাসা নিয়েই ঢাকা থেকে দেশের প্রতিটি প্রান্তে পৌঁছে দিই আপনার মালামাল।
            </p>
          </div>

          <div className="shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenQuickPopout}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#102C4E] bg-[#FBBF24] hover:bg-[#F59E0B] rounded-lg shadow-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>তাৎক্ষণিক বুকিং পপ-আপ খুলুন</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
