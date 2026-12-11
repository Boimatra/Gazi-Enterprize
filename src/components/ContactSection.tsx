import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/transportData';

interface ContactErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'আপনার নাম লিখুন।';
    }
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'মোবাইল নম্বর লিখুন।';
    } else if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      nextErrors.phone = 'সঠিক মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }
    if (!message.trim()) {
      nextErrors.message = 'আপনার প্রশ্ন বা বার্তাটি লিখুন।';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formatted = [
      'আসসালামু আলাইকুম, গাজী এন্টারপ্রাইজ।',
      `নাম: ${name.trim()}`,
      `মোবাইল: ${phone.trim()}`,
      `বার্তা: ${message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(formatted);
    setSubmittedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Business Identity & Direct Call/WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[#F28C28] mb-2">
              যোগাযোগ করুন
            </p>
            <h2
              className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              {BUSINESS_INFO.banglaName} ({BUSINESS_INFO.englishName})
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              পিকআপ, কাভার্ড ভ্যান বা ট্রাক ভাড়া এবং মালামাল পরিবহন সংক্রান্ত যেকোনো তথ্যের জন্য সরাসরি কল করুন অথবা WhatsApp-এ বার্তা পাঠান।
            </p>

            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">ফোন নম্বর</p>
                  <p className="font-display font-bold text-lg text-[#102C4E] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#102C4E] hover:bg-[#0B1F38] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#F28C28]" />
                  <span>কল করুন</span>
                </a>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">WhatsApp নম্বর</p>
                  <p className="font-display font-bold text-lg text-[#102C4E] tabular-nums">
                    {BUSINESS_INFO.whatsappDisplay}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#102C4E]">
                    সেবা এলাকা: সারা বাংলাদেশ
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    নিজস্ব গাড়ি ও সহযোগী পরিবহন নেটওয়ার্কের মাধ্যমে দেশের বিভিন্ন রুটে পরিবহন সুবিধা।
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Quick Contact Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl text-[#102C4E] mb-2">
                সংক্ষিপ্ত বার্তা পাঠান
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                আপনার প্রশ্ন বা পরিবহন প্রয়োজনের কথা লিখে পাঠালে সরাসরি আমাদের WhatsApp-এ সংযুক্ত হতে পারবেন।
              </p>

              {submittedUrl ? (
                <div className="p-5 bg-white border border-emerald-200 rounded-xl space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-base text-slate-900">
                        আপনার বার্তা WhatsApp-এ পাঠানোর জন্য প্রস্তুত
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        নিচের বাটনে ক্লিক করে সরাসরি চ্যাট শুরু করতে পারেন, আমাদের টিম দ্রুত সাড়া দেবে।
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp-এ পাঠান</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedUrl(null);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#102C4E] underline underline-offset-4 cursor-pointer"
                    >
                      নতুন বার্তা লিখুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        আপনার নাম *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="আপনার নাম লিখুন"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                      >
                        মোবাইল নম্বর *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base tabular-nums focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#102C4E] mb-1.5"
                    >
                      আপনার বার্তা *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="গাড়ি ভাড়া বা পরিবহন সংক্রান্ত আপনার প্রশ্ন লিখুন..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:border-[#102C4E] focus:ring-2 focus:ring-[#F28C28]/30"
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102C4E]"
                  >
                    <Send className="w-4 h-4" />
                    <span>WhatsApp-এ বার্তা পাঠান</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
