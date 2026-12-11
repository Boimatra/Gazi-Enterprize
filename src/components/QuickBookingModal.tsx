import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Phone,
  Send,
  Truck,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLES,
  buildWhatsAppUrl,
} from '../data/transportData';

interface QuickBookingModalProps {
  isOpen: boolean;
  initialVehicle?: string;
  onClose: () => void;
}

export function QuickBookingModal({
  isOpen,
  initialVehicle,
  onClose,
}: QuickBookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('ঢাকা');
  const [dropoff, setDropoff] = useState('');
  const [vehicle, setVehicle] = useState(initialVehicle || VEHICLES[0].name);
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialVehicle) {
      setVehicle(initialVehicle);
    }
  }, [initialVehicle]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');

    if (!name.trim()) {
      setError('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setError('সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
      return;
    }
    if (!pickup.trim() || !dropoff.trim()) {
      setError('মালামাল নেওয়ার এবং পৌঁছানোর স্থান লিখুন।');
      return;
    }

    setError(null);
    const msg = [
      'আসসালামু আলাইকুম, গাজী এন্টারপ্রাইজ।',
      'তাৎক্ষণিক পপ-আপ থেকে বুকিং অনুরোধ:',
      `• নাম: ${name.trim()}`,
      `• মোবাইল: ${phone.trim()}`,
      `• রুট: ${pickup.trim()} থেকে ${dropoff.trim()}`,
      `• গাড়ির ধরন: ${vehicle}`,
      '',
      'অনুগ্রহ করে গাড়ির প্রাপ্যতা ও ভাড়া জানাবেন। ধন্যবাদ।',
    ].join('\n');

    const url = buildWhatsAppUrl(msg);
    setPreparedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-booking-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#091B33]/75 backdrop-blur-sm"
          />

          {/* Pop-out Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Top Navy Header with emotional slogan */}
            <div className="bg-[#102C4E] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F28C28] mb-1">
                  <Truck className="w-4 h-4" />
                  <span>{BUSINESS_INFO.primaryTagline}</span>
                </div>
                <h3
                  id="quick-booking-title"
                  className="font-display font-bold text-xl sm:text-2xl text-white"
                >
                  দ্রুত গাড়ি ভাড়া ও ভাড়ার তথ্য
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  মাত্র ৩০ সেকেন্ডে রুট ও গাড়ি পাঠিয়ে আমাদের সাথে যুক্ত হোন।
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="পপ-আপ বন্ধ করুন"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {preparedUrl ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-base text-emerald-950">
                        অনুরোধ WhatsApp-এ পাঠানোর জন্য প্রস্তুত
                      </p>
                      <p className="text-sm text-emerald-900 mt-1">
                        আমাদের টিম রুট ও গাড়ির প্রাপ্যতা যাচাই করে আপনাকে সঠিক ভাড়া নিশ্চিত করবে।
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp খুলুন</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreparedUrl(null)}
                      className="px-4 py-3 text-sm font-medium text-[#102C4E] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      আবার লিখুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-2">
                      গাড়ির ধরন বেছে নিন
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {VEHICLES.map((item) => {
                        const active = vehicle === item.name;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setVehicle(item.name)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                              active
                                ? 'bg-[#102C4E] text-white border-[#102C4E]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F28C28]'
                            }`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="pop-name"
                        className="block text-xs font-semibold text-[#102C4E] mb-1"
                      >
                        আপনার নাম *
                      </label>
                      <input
                        id="pop-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="আপনার নাম"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pop-phone"
                        className="block text-xs font-semibold text-[#102C4E] mb-1"
                      >
                        মোবাইল নম্বর *
                      </label>
                      <input
                        id="pop-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="pop-pickup"
                        className="block text-xs font-semibold text-[#102C4E] mb-1"
                      >
                        কোথা থেকে *
                      </label>
                      <input
                        id="pop-pickup"
                        type="text"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="যেমন: ঢাকা"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pop-dropoff"
                        className="block text-xs font-semibold text-[#102C4E] mb-1"
                      >
                        কোথায় যাবে *
                      </label>
                      <input
                        id="pop-dropoff"
                        type="text"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                        placeholder="যেমন: চট্টগ্রাম / সিলেট"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{error}</span>
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>WhatsApp-এ পাঠান</span>
                    </button>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#102C4E] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F28C28]" />
                      <span>সরাসরি কল</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
