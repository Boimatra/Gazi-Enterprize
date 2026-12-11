import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/transportData';

export function WhyChooseSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold text-[#F28C28] mb-2">
            আমাদের বৈশিষ্ট্য
          </p>
          <h2
            className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            কেন গাজী এন্টারপ্রাইজ বেছে নেবেন?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.38,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200/80 hover:border-[#102C4E]/30 transition-colors flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F28C28] shrink-0" />
                <h3 className="font-display font-bold text-lg text-[#102C4E]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed pl-8">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
