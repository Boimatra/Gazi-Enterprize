import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle, Phone, Zap } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/transportData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onQuickPopoutClick: () => void;
}

const TRUST_INDICATORS = [
  'সারা বাংলাদেশে পরিবহন',
  'নিজস্ব ও ভাড়ায় গাড়ির ব্যবস্থা',
  'সহজ ফোন ও WhatsApp বুকিং',
] as const;

export function HeroSection({
  onBookClick,
  onQuickPopoutClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#102C4E] text-white overflow-hidden"
    >
      {/* Mobile / Tablet Top Truck Showcase (keeps full loaded truck visible) */}
      <div className="relative lg:hidden w-full aspect-[16/9] sm:aspect-[21/10] bg-[#0B1F38] overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE}
          alt="গাজী এন্টারপ্রাইজের মালামাল বোঝাই পিকআপ ও মিনি ট্রাক মহাসড়কে চলছে"
          fallbackLabel="গাজী এন্টারপ্রাইজ — পিকআপ ও ট্রাক পরিবহন"
          loading="eager"
          className="w-full h-full object-cover object-[42%_center] saturate-[0.88] contrast-[1.05] brightness-[0.95]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#102C4E]/35 via-transparent to-[#F28C28]/10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102C4E] via-[#102C4E]/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Desktop Right-Positioned Color-Tuned Hero Photography */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[60%] overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE}
          alt="গাজী এন্টারপ্রাইজের মালামাল বোঝাই পিকআপ ও মিনি ট্রাক মহাসড়কে চলছে"
          fallbackLabel="গাজী এন্টারপ্রাইজ — পিকআপ ও ট্রাক পরিবহন"
          loading="eager"
          className="w-full h-full object-cover object-[38%_center] saturate-[0.86] contrast-[1.05] brightness-[0.94]"
        />
        {/* Warm-navy color atmosphere harmonization */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#102C4E]/40 via-[#102C4E]/10 to-[#F28C28]/12 mix-blend-multiply pointer-events-none"
          aria-hidden="true"
        />
        {/* Seamless feathering from deep navy left canvas into highway scene */}
        <div
          className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#102C4E] via-[#102C4E]/80 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1F38]/85 via-[#0B1F38]/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl lg:max-w-[540px]"
        >
          {/* Unboxed typographic tagline metadata */}
          <p className="text-sm sm:text-base font-medium text-[#F28C28] tracking-wide mb-3.5">
            <span>{BUSINESS_INFO.primaryTagline}</span>
            <span className="mx-2 text-white/45" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-100">{BUSINESS_INFO.supportingTagline}</span>
          </p>

          <h1
            className="font-display font-bold text-white leading-[1.16] tracking-tight mb-5"
            style={{
              fontSize: 'clamp(2.15rem, 4vw, 3.45rem)',
              textWrap: 'balance',
            }}
          >
            পিকআপ ও ট্রাক ভাড়া এখন আরও সহজ
          </h1>

          <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-3">
            বাসা বদল, ব্যবসায়িক পণ্য পরিবহন কিংবা যেকোনো মালামাল পৌঁছে দিতে গাজী এন্টারপ্রাইজ আছে আপনার পাশে।
          </p>

          <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed mb-8">
            আপনার পরিবারের যত্নে রাখা আসবাব হোক বা ব্যবসার প্রথম চালান—প্রতিটি গন্তব্যে আমরা পৌঁছে দিই ভরসা, দায়িত্ব আর আন্তরিকতা।
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 mb-5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg shadow-lg shadow-black/25 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#102C4E]"
            >
              <span>গাড়ি ভাড়া করুন</span>
              <ArrowDownRight className="w-5 h-5" />
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-[#102C4E] bg-white hover:bg-slate-100 rounded-lg shadow-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            >
              <MessageCircle className="w-5 h-5 text-[#15803D]" />
              <span>WhatsApp-এ অর্ডার করুন</span>
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <button
              type="button"
              onClick={onQuickPopoutClick}
              className="inline-flex items-center gap-1.5 font-semibold text-[#FBBF24] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4" />
              <span>তাৎক্ষণিক বুকিং পপ-আপ</span>
            </button>

            <span className="text-white/35" aria-hidden="true">
              |
            </span>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-medium text-white/95 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#F28C28]" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneBangla}</span>
            </a>
          </div>
        </motion.div>

        {/* Full-width 3-column unboxed trust indicator strip below hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-white/20 pt-6 mt-10 lg:mt-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
            {TRUST_INDICATORS.map((indicator, idx) => (
              <div
                key={indicator}
                className="flex items-center gap-3 text-slate-100"
              >
                <span className="text-sm font-semibold tabular-nums text-[#F28C28]">
                  ০{idx + 1}.
                </span>
                <span className="text-sm sm:text-base font-medium">
                  {indicator}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
