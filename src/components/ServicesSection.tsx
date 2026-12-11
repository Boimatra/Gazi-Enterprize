import { motion } from 'motion/react';
import {
  Building2,
  Factory,
  Hammer,
  Home,
  Layers,
  Package,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/transportData';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Home> = {
  home: Home,
  building: Building2,
  hammer: Hammer,
  bricks: Layers,
  store: Store,
  package: Package,
  factory: Factory,
  shieldCheck: ShieldCheck,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-sm font-semibold text-[#F28C28] mb-2">
            আমাদের পরিবহন সেবা
          </p>
          <h2
            className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            আপনার প্রয়োজন অনুযায়ী সব ধরনের মালামাল পরিবহন
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            ব্যক্তিগত বাসা বদল থেকে শুরু করে বড় বাণিজ্যিক বা নির্মাণসামগ্রী—বৈধ সব ধরনের পণ্য পরিবহনে আমরা প্রস্তুত।
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.36,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group p-6 bg-white border border-slate-200 rounded-xl hover:border-[#102C4E]/35 hover:shadow-md transition-shadow duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#F5F7FA] border border-slate-200/80 flex items-center justify-center text-[#102C4E] group-hover:bg-[#102C4E] group-hover:text-white transition-colors duration-150">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold tabular-nums text-slate-400">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#102C4E] mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
