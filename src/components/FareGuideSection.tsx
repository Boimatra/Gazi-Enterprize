import { motion } from 'motion/react';
import { Info, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, VEHICLES } from '../data/transportData';

interface FareGuideSectionProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

const FARE_ROWS = [
  {
    vehicleName: 'ছোট পিকআপ',
    bookingValue: VEHICLES[0].name,
    useCase: 'বাসা বদলের ছোট মালামাল ও ব্যক্তিগত পণ্য',
    priceRange: '৳১,৫০০ – ৳৩,০০০',
  },
  {
    vehicleName: 'মাঝারি পিকআপ',
    bookingValue: VEHICLES[1].name,
    useCase: 'ফার্নিচার, ব্যবসায়িক পণ্য ও নির্মাণসামগ্রী',
    priceRange: '৳২,০০০ – ৳৪,০০০',
  },
  {
    vehicleName: 'বড় পিকআপ',
    bookingValue: VEHICLES[2].name,
    useCase: 'বেশি মালামাল ও আবৃত পরিবহন (কাভার্ড ভ্যান)',
    priceRange: '৳৩,০০০ – ৳৫,০০০',
  },
  {
    vehicleName: 'মিনি ট্রাক',
    bookingValue: VEHICLES[3].name,
    useCase: 'ভারী মালামাল, হার্ডওয়্যার ও বাণিজ্যিক পণ্য',
    priceRange: '৳৩,৫০০ – ৳৬,০০০',
  },
  {
    vehicleName: 'বড় ট্রাক',
    bookingValue: VEHICLES[4].name,
    useCase: 'বড় চালান, কারখানার পণ্য ও দূরপাল্লার রুট',
    priceRange: '৳৫,০০০ থেকে শুরু',
  },
] as const;

export function FareGuideSection({ onSelectVehicleForBooking }: FareGuideSectionProps) {
  return (
    <section id="fares" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: context, disclaimer, and phone CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[#F28C28] mb-2">
              আনুমানিক ভাড়ার ধারণা (নমুনা তালিকা)
            </p>
            <h2
              className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              গাড়িভেদে আনুমানিক ভাড়ার পরিসর
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              নিচে প্রদর্শিত মূল্যগুলো কেবল একটি প্রাথমিক ধারণা দেওয়ার জন্য নমুনা বা ডেমো হিসাব হিসেবে দেওয়া হয়েছে—এগুলো কোনো চূড়ান্ত বা নির্ধারিত কোটেশন নয়।
            </p>

            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 mb-6">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#102C4E] shrink-0 mt-0.5" />
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  ভাড়া নির্ভর করবে দূরত্ব, গাড়ির ধরন, মালামালের পরিমাণ, লোডিং-আনলোডিং এবং রুটের ওপর। সঠিক ভাড়া জানতে যোগাযোগ করুন।
                </p>
              </div>
            </div>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#102C4E] hover:bg-[#0B1F38] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            >
              <Phone className="w-5 h-5 text-[#F28C28]" />
              <span>সঠিক ভাড়া জানতে কল করুন</span>
            </motion.a>
          </motion.div>

          {/* Right column: clean tabular price range list */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-[#102C4E] text-white flex items-center justify-between gap-4">
                <span className="font-display font-semibold text-base">
                  গাড়ির ধরন
                </span>
                <span className="font-display font-semibold text-base">
                  নমুনা আনুমানিক ভাড়া
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {FARE_ROWS.map((row) => (
                  <div
                    key={row.vehicleName}
                    className="px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F5F7FA]/80 transition-colors"
                  >
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#102C4E]">
                        {row.vehicleName}
                      </h3>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {row.useCase}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <span className="font-display font-bold text-lg sm:text-xl text-[#102C4E] tabular-nums">
                        {row.priceRange}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectVehicleForBooking(row.bookingValue)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#102C4E] bg-slate-100 hover:bg-[#F28C28] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
                        aria-label={`${row.vehicleName} বুকিং ফর্মে নির্বাচন করুন`}
                      >
                        <span>নির্বাচন</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              * উল্লিখিত সকল ভাড়া ডেমো ও আনুমানিক ধারণা; শহরের ভেতরে ও আন্তঃজেলা রুটে ভাড়া ভিন্ন হতে পারে।
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
