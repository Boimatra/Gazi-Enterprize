import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/transportData';

export function Footer() {
  return (
    <footer className="bg-[#0B1F38] text-slate-300 pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Short Description */}
          <div className="md:col-span-5">
            <h3 className="font-display font-bold text-xl text-white mb-2">
              {BUSINESS_INFO.banglaName} ({BUSINESS_INFO.englishName})
            </h3>
            <p className="text-sm text-[#F28C28] font-medium mb-3">
              {BUSINESS_INFO.primaryTagline} {BUSINESS_INFO.supportingTagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              পিকআপ, কাভার্ড ভ্যান, মিনি ট্রাক এবং বড় ট্রাক ভাড়া ও দেশব্যাপী নিরাপদ মালামাল পরিবহন সেবা। নিজস্ব ও সহযোগী গাড়ির ব্যবস্থায় সারা বাংলাদেশে সেবা প্রদান করা হয়।
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-base text-white mb-3">
              প্রয়োজনীয় লিংক
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#F28C28] transition-colors">
                  হোম
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F28C28] transition-colors">
                  আমাদের সার্ভিস
                </a>
              </li>
              <li>
                <a href="#vehicles" className="hover:text-[#F28C28] transition-colors">
                  গাড়ি ভাড়া
                </a>
              </li>
              <li>
                <a href="#fares" className="hover:text-[#F28C28] transition-colors">
                  ভাড়ার ধারণা
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#F28C28] transition-colors">
                  অনলাইন বুকিং
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F28C28] transition-colors">
                  যোগাযোগ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Nationwide Coverage */}
          <div className="md:col-span-4">
            <h4 className="font-display font-semibold text-base text-white mb-3">
              সরাসরি যোগাযোগ
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2 text-slate-200 hover:text-[#F28C28] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F28C28]" />
                <span>ফোন: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-200 hover:text-[#F28C28] transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
                <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
              </a>
              <p className="text-xs text-slate-400 pt-2 leading-relaxed">
                সারা বাংলাদেশে পরিবহন সেবা — আপনার প্রয়োজন অনুযায়ী গাড়ি ও রুট নিশ্চিত করতে কল বা মেসেজ করুন।
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © ২০২৬ {BUSINESS_INFO.englishName} ({BUSINESS_INFO.banglaName})। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>বাংলাদেশব্যাপী পিকআপ ও ট্রাক ভাড়া সেবা</p>
        </div>
      </div>
    </footer>
  );
}
