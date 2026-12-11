import { motion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/transportData';

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-semibold text-[#F28C28] mb-2">
            সহজ প্রক্রিয়া
          </p>
          <h2
            className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            মাত্র ৪টি ধাপে গাড়ি ভাড়া করুন
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.38,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#102C4E] text-white font-display font-bold text-base flex items-center justify-center tabular-nums mb-5">
                  {step.stepNumber}
                </div>
                <h3 className="font-display font-bold text-lg text-[#102C4E] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
