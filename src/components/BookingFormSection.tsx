import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  VEHICLES,
  buildWhatsAppUrl,
} from '../data/transportData';

interface BookingFormSectionProps {
  selectedVehicle: string;
  pickupPrefill?: string;
  dropoffPrefill?: string;
}

interface BookingFormState {
  customerName: string;
  phone: string;
  whatsapp: string;
  pickupLocation: string;
  dropoffLocation: string;
  vehicleType: string;
  goodsDescription: string;
  travelDate: string;
  notes: string;
}

interface FormErrors {
  customerName?: string;
  phone?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  vehicleType?: string;
  goodsDescription?: string;
  travelDate?: string;
}

function isValidBdPhone(value: string): boolean {
  const cleaned = value.replace(/[\s-]/g, '');
  return /^(\+?88)?01[3-9]\d{8}$/.test(cleaned);
}

export function BookingFormSection({
  selectedVehicle,
  pickupPrefill,
  dropoffPrefill,
}: BookingFormSectionProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingFormState>({
    customerName: '',
    phone: '',
    whatsapp: '',
    pickupLocation: '',
    dropoffLocation: '',
    vehicleType: selectedVehicle || VEHICLES[0].name,
    goodsDescription: '',
    travelDate: todayStr,
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedVehicle) {
      setFormData((prev) => ({ ...prev, vehicleType: selectedVehicle }));
    }
  }, [selectedVehicle]);

  useEffect(() => {
    if (pickupPrefill) {
      setFormData((prev) => ({ ...prev, pickupLocation: pickupPrefill }));
    }
  }, [pickupPrefill]);

  useEffect(() => {
    if (dropoffPrefill) {
      setFormData((prev) => ({ ...prev, dropoffLocation: dropoffPrefill }));
    }
  }, [dropoffPrefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'অনুগ্রহ করে আপনার নাম লিখুন।';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'মোবাইল নম্বর প্রদান করা আবশ্যক।';
    } else if (!isValidBdPhone(formData.phone)) {
      nextErrors.phone = 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }
    if (!formData.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'মালামাল নেওয়ার স্থান উল্লেখ করুন।';
    }
    if (!formData.dropoffLocation.trim()) {
      nextErrors.dropoffLocation = 'মালামাল পৌঁছানোর স্থান উল্লেখ করুন।';
    }
    if (!formData.vehicleType) {
      nextErrors.vehicleType = 'গাড়ির ধরন নির্বাচন করুন।';
    }
    if (!formData.goodsDescription.trim()) {
      nextErrors.goodsDescription = 'মালামালের সংক্ষিপ্ত বিবরণ দিন।';
    }
    if (!formData.travelDate) {
      nextErrors.travelDate = 'যাত্রার তারিখ নির্বাচন করুন।';
    }
    return nextErrors;
  };

  const formatBanglaBookingMessage = (data: BookingFormState): string => {
    const lines = [
      'আসসালামু আলাইকুম, গাজী এন্টারপ্রাইজ।',
      'আমি গাড়ি ভাড়ার জন্য একটি বুকিং অনুরোধ পাঠাচ্ছি:',
      '',
      `• গ্রাহকের নাম: ${data.customerName.trim()}`,
      `• মোবাইল নম্বর: ${data.phone.trim()}`,
      data.whatsapp.trim() ? `• WhatsApp নম্বর: ${data.whatsapp.trim()}` : null,
      `• মালামাল নেওয়ার স্থান: ${data.pickupLocation.trim()}`,
      `• মালামাল পৌঁছানোর স্থান: ${data.dropoffLocation.trim()}`,
      `• গাড়ির ধরন: ${data.vehicleType}`,
      `• মালামালের বিবরণ: ${data.goodsDescription.trim()}`,
      `• যাত্রার তারিখ: ${data.travelDate}`,
      data.notes.trim() ? `• অতিরিক্ত নির্দেশনা: ${data.notes.trim()}` : null,
      '',
      'অনুগ্রহ করে গাড়ির প্রাপ্যতা ও ভাড়া জানিয়ে নিশ্চিত করবেন। ধন্যবাদ।',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const launchWhatsAppSafely = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const message = formatBanglaBookingMessage(formData);
    const url = buildWhatsAppUrl(message);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedMessage(message);
      setWhatsappUrl(url);
      launchWhatsAppSafely(url);
    }, 250);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback omitted safely
    }
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base placeholder:text-slate-400 focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30 transition-colors';

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-[#102C4E] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side Info & Assurance */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[#F28C28] mb-2">
              অনলাইন বুকিং অনুরোধ
            </p>
            <h2
              className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              সহজ ফর্ম পূরণ করে WhatsApp-এ বুকিং পাঠান
            </h2>
            <p className="text-base text-slate-200 leading-relaxed mb-8">
              আপনার যাত্রার বিবরণ নিচের ফর্মে লিখে পাঠালে সরাসরি আমাদের WhatsApp নম্বরে তথ্য পৌঁছে যাবে। একাউন্ট খোলার কোনো ঝামেলা নেই।
            </p>

            <div className="space-y-4 border-t border-white/15 pt-6 text-sm sm:text-[15px] text-slate-200">
              <p>
                • ফর্ম পাঠানোর সাথে সাথে বুকিং চূড়ান্ত হয় না—আমাদের টিম গাড়ির প্রাপ্যতা ও সঠিক ভাড়া যাচাই করে আপনাকে নিশ্চিত করবে।
              </p>
              <p>
                • জরুরি প্রয়োজনে ফর্ম ছাড়াই সরাসরি ফোনে কথা বলে গাড়ি বুকিং করতে পারেন।
              </p>
            </div>

            <div className="mt-8 p-5 rounded-xl bg-white/10 border border-white/15">
              <p className="text-xs text-slate-300 mb-1">সরাসরি যোগাযোগ নম্বর</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-display font-bold text-lg text-white hover:text-[#F28C28] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F28C28]" />
                  <span>{BUSINESS_INFO.phoneBangla}</span>
                </a>
                <span className="text-white/30" aria-hidden="true">
                  |
                </span>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display font-bold text-lg text-white hover:text-[#F28C28] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
                  <span>WhatsApp: {BUSINESS_INFO.whatsappBangla}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white text-slate-900 rounded-xl p-6 sm:p-8 shadow-xl">
              {submittedMessage ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-lg text-emerald-950">
                        বুকিং বার্তা প্রস্তুত হয়েছে
                      </h3>
                      <p className="text-sm text-emerald-900 mt-1 leading-relaxed">
                        এটি এখনো চূড়ান্ত বুকিং নয়। গাজী এন্টারপ্রাইজের টিম আপনার রুট অনুযায়ী গাড়ির প্রাপ্যতা ও সঠিক ভাড়া যাচাই করে নিশ্চিত করবে।
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      প্রস্তুতকৃত WhatsApp বার্তা:
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 bg-[#F5F7FA] border border-slate-200 rounded-lg p-4 leading-relaxed">
                      {submittedMessage}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>WhatsApp চ্যাট খুলুন</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#102C4E] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>কপি হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>বার্তা কপি করুন</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#102C4E] underline underline-offset-4 cursor-pointer"
                    >
                      তথ্য পরিবর্তন করুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        গ্রাহকের নাম *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({ ...formData, customerName: e.target.value })
                        }
                        placeholder="আপনার পূর্ণ নাম"
                        className={inputBaseClass}
                      />
                      {errors.customerName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        মোবাইল নম্বর *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="017XXXXXXXX"
                        className={`${inputBaseClass} tabular-nums`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-whatsapp"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        WhatsApp নম্বর (ঐচ্ছিক)
                      </label>
                      <input
                        id="booking-whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        placeholder="ভিন্ন নম্বর হলে লিখুন"
                        className={`${inputBaseClass} tabular-nums`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        যাত্রার তারিখ *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={todayStr}
                        value={formData.travelDate}
                        onChange={(e) =>
                          setFormData({ ...formData, travelDate: e.target.value })
                        }
                        className={`${inputBaseClass} tabular-nums`}
                      />
                      {errors.travelDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.travelDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-pickup"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        মালামাল নেওয়ার স্থান *
                      </label>
                      <input
                        id="booking-pickup"
                        type="text"
                        required
                        value={formData.pickupLocation}
                        onChange={(e) =>
                          setFormData({ ...formData, pickupLocation: e.target.value })
                        }
                        placeholder="যেমন: মিরপুর ১০, ঢাকা"
                        className={inputBaseClass}
                      />
                      {errors.pickupLocation && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickupLocation}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-dropoff"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        মালামাল পৌঁছানোর স্থান *
                      </label>
                      <input
                        id="booking-dropoff"
                        type="text"
                        required
                        value={formData.dropoffLocation}
                        onChange={(e) =>
                          setFormData({ ...formData, dropoffLocation: e.target.value })
                        }
                        placeholder="যেমন: নাসিরাবাদ, চট্টগ্রাম"
                        className={inputBaseClass}
                      />
                      {errors.dropoffLocation && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.dropoffLocation}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                    >
                      গাড়ির ধরন *
                    </label>
                    <select
                      id="booking-vehicle"
                      required
                      value={formData.vehicleType}
                      onChange={(e) =>
                        setFormData({ ...formData, vehicleType: e.target.value })
                      }
                      className={inputBaseClass}
                    >
                      {VEHICLES.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.name}>
                          {vehicle.name} ({vehicle.sampleFare})
                        </option>
                      ))}
                    </select>
                    {errors.vehicleType && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.vehicleType}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-goods"
                      className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                    >
                      মালামালের বিবরণ *
                    </label>
                    <input
                      id="booking-goods"
                      type="text"
                      required
                      value={formData.goodsDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          goodsDescription: e.target.value,
                        })
                      }
                      placeholder="যেমন: ২ রুমের ফার্নিচার ও ফ্রিজ / ৫০ কার্টন পণ্য"
                      className={inputBaseClass}
                    />
                    {errors.goodsDescription && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.goodsDescription}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                    >
                      অতিরিক্ত নির্দেশনা (ঐচ্ছিক)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="লোডিং-আনলোডিং লেবার প্রয়োজন কিনা বা সময় সম্পর্কিত কোনো তথ্য"
                      className={inputBaseClass}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] disabled:opacity-60 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102C4E]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>বার্তা প্রস্তুত হচ্ছে...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>WhatsApp-এ বুকিং পাঠান</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#102C4E] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
                    >
                      <Phone className="w-4 h-4 text-[#F28C28]" />
                      <span>ফোন করুন</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
