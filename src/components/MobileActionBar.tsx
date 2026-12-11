import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/transportData';

interface MobileActionBarProps {
  onBookClick: () => void;
}

export function MobileActionBar({ onBookClick }: MobileActionBarProps) {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp-এ সরাসরি বার্তা পাঠান"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm shadow-lg shadow-black/20 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Action Bar (compact height <= 56px so total sticky <= 15% viewport) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_16px_rgba(16,44,78,0.08)]"
        role="navigation"
        aria-label="মোবাইল দ্রুত অ্যাকশন বার"
      >
        <div className="grid grid-cols-3 h-14">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 text-sm font-semibold text-[#102C4E] hover:bg-slate-50 active:bg-slate-100 border-r border-slate-200 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#F28C28]" />
            <span>কল করুন</span>
          </a>

          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-sm font-semibold text-[#15803D] hover:bg-emerald-50 active:bg-emerald-100 border-r border-slate-200 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] active:bg-[#C56912] transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>বুকিং</span>
          </button>
        </div>
      </div>
    </>
  );
}
