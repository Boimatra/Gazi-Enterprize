import { motion } from 'motion/react';
import { ArrowRight, Check, Zap } from 'lucide-react';
import { VEHICLES, type VehicleCategory } from '../data/transportData';
import { ResilientImage } from './ResilientImage';

interface VehicleFleetSectionProps {
  onSelectVehicle: (vehicleName: string) => void;
  onQuickPopoutVehicle: (vehicleName: string) => void;
}

export function VehicleFleetSection({
  onSelectVehicle,
  onQuickPopoutVehicle,
}: VehicleFleetSectionProps) {
  const featuredVehicles = VEHICLES.slice(0, 2);
  const standardVehicles = VEHICLES.slice(2);

  const renderVehicleCard = (
    vehicle: VehicleCategory,
    isFeatured: boolean,
    index: number
  ) => (
    <motion.article
      key={vehicle.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-lg"
    >
      <div
        className={`relative overflow-hidden bg-slate-100 ${
          isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <ResilientImage
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fallbackLabel={vehicle.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 mb-1.5">
            {vehicle.shortLabel}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span className="text-[#102C4E] font-semibold tabular-nums">
              {vehicle.sampleFare}
            </span>
          </p>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-[#102C4E] mb-3">
            {vehicle.name}
          </h3>

          <ul className="space-y-2 mb-6">
            {vehicle.highlights.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-[15px] text-slate-600 leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onQuickPopoutVehicle(vehicle.name)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F28C28] hover:text-[#102C4E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>দ্রুত পপ-আপ</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectVehicle(vehicle.name)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#102C4E] hover:text-white bg-slate-100 hover:bg-[#102C4E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          >
            <span>বুকিং করুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section id="vehicles" className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F28C28] mb-2">
              আমাদের গাড়ির বহর
            </p>
            <h2
              className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              মালামালের পরিমাণ অনুযায়ী সঠিক গাড়ি বেছে নিন
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-600 max-w-md leading-relaxed">
            গাজী এন্টারপ্রাইজের নিজস্ব গাড়ির পাশাপাশি প্রয়োজনে পার্টনার নেটওয়ার্ক থেকেও গাড়ির ব্যবস্থা করা হয়। গাড়ির প্রাপ্যতা ও নির্ধারিত ভাড়া যোগাযোগের পর নিশ্চিত করা হবে।
          </p>
        </motion.div>

        {/* Asymmetric editorial grid: 2 prominent pickup cards + 3 heavy/covered cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredVehicles.map((v, i) => renderVehicleCard(v, true, i))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {standardVehicles.map((v, i) => renderVehicleCard(v, false, i + 2))}
        </div>
      </div>
    </section>
  );
}
