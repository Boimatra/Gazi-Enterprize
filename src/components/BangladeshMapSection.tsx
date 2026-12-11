import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Navigation, Route } from 'lucide-react';
import { DIVISION_LOCATIONS, type DivisionLocation } from '../data/transportData';

interface BangladeshMapSectionProps {
  onSelectDivisionRoute: (cityName: string, role: 'pickup' | 'dropoff') => void;
}

const DHAKA_HUB = DIVISION_LOCATIONS[0];

export function BangladeshMapSection({
  onSelectDivisionRoute,
}: BangladeshMapSectionProps) {
  const [activeDivision, setActiveDivision] = useState<DivisionLocation>(
    DIVISION_LOCATIONS[7] // চট্টগ্রাম initially highlighted
  );
  const [routeViewMode, setRouteViewMode] = useState<'all' | 'focus'>('all');
  const [pulseSeed, setPulseSeed] = useState(0);

  const handleSelectDivision = (loc: DivisionLocation) => {
    setActiveDivision(loc);
    setRouteViewMode('focus');
    setPulseSeed((prev) => prev + 1);
  };

  const handleShowAllRoutes = () => {
    setRouteViewMode('all');
    setPulseSeed((prev) => prev + 1);
  };

  return (
    <section
      id="coverage"
      className="py-16 sm:py-24 bg-[#F5F7FA] border-y border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Nationwide coverage narrative & interactive division selector */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#F28C28] mb-2">
              দেশব্যাপী পরিবহন নেটওয়ার্ক
            </p>
            <h2
              className="font-display font-bold text-2xl sm:text-4xl text-[#102C4E] leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              সারা বাংলাদেশে মালামাল পৌঁছে দিই
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              আপনার লোকেশন থেকে দেশের বিভিন্ন গন্তব্যে গাড়ির ব্যবস্থা জানতে যোগাযোগ করুন। ঢাকা থেকে দেশের সব বিভাগীয় শহর ও জেলা পর্যায়ে পিকআপ ও ট্রাকের মাধ্যমে নিরাপদে মালামাল পৌঁছে দেওয়া হয়।
            </p>

            {/* Interactive Map Mode Controls */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <button
                type="button"
                onClick={handleShowAllRoutes}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer border ${
                  routeViewMode === 'all'
                    ? 'bg-[#102C4E] text-white border-[#102C4E]'
                    : 'bg-white text-[#102C4E] border-slate-200 hover:border-[#F28C28]'
                }`}
              >
                <Route className="w-4 h-4 text-[#F28C28]" />
                <span>সকল রুটের সংযোগ দেখুন</span>
              </button>
            </div>

            {/* Interactive 8-Division selector grid */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                যেকোনো অঞ্চল নির্বাচন করে রুট দেখুন (উদাহরণস্বরূপ গন্তব্য):
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DIVISION_LOCATIONS.map((loc) => {
                  const isActive = activeDivision.id === loc.id;
                  return (
                    <motion.button
                      key={loc.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectDivision(loc)}
                      className={`px-3 py-2.5 rounded-lg text-sm font-semibold text-left flex items-center gap-2 transition-colors duration-150 cursor-pointer border whitespace-nowrap ${
                        isActive
                          ? 'bg-[#102C4E] text-white border-[#102C4E]'
                          : 'bg-white text-[#102C4E] border-slate-200 hover:border-[#F28C28]'
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#F28C28]' : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{loc.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active destination quick-fill box */}
            <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    নির্বাচিত গন্তব্য · {activeDivision.regionLabel}
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#102C4E] mt-0.5">
                    {activeDivision.name} অঞ্চলে পরিবহন সেবা
                  </h3>
                </div>
                <Navigation className="w-5 h-5 text-[#F28C28] shrink-0 mt-1" />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectDivisionRoute(activeDivision.name, 'pickup')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>এখান থেকে মালামাল পাঠাব</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectDivisionRoute(activeDivision.name, 'dropoff')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102C4E] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>এখানে মালামাল নেব</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              * মানচিত্রে প্রদর্শিত শহরগুলো কেবল দেশব্যাপী পরিবহন সেবার উদাহরণস্বরূপ গন্তব্য; কোনো নির্দিষ্ট শাখা অফিস নয়।
            </p>
          </motion.div>

          {/* Right column: Authentic Real Bangladesh Map with Slow Moving Small Pickup & Truck Icons */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                <p className="text-sm font-display font-bold text-[#102C4E]">
                  সারা বাংলাদেশে পরিবহন রুট মানচিত্র
                </p>
                <span className="text-xs font-semibold text-[#F28C28]">
                  {routeViewMode === 'all'
                    ? 'ঢাকা থেকে সকল বিভাগ'
                    : `ঢাকা ⇄ ${activeDivision.name}`}
                </span>
              </div>

              <div className="relative w-full max-w-[440px] mx-auto aspect-[1050/1450] bg-white rounded-xl overflow-hidden">
                {/* Accurate Bangladesh Map Image */}
                <img
                  src="/assets/aistudio/image_58d6f797.png"
                  alt="বাংলাদেশের মানচিত্র"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                />

                {/* Pixel-Aligned 1050x1450 SVG Route & Slow Moving Vehicle Icons Overlay */}
                <svg
                  key={pulseSeed}
                  viewBox="0 0 1050 1450"
                  className="absolute inset-0 w-full h-full"
                  role="img"
                  aria-label="ঢাকা থেকে বাংলাদেশের ৮টি বিভাগীয় অঞ্চলে পিকআপ ও ট্রাক পরিবহন রুট মানচিত্র"
                >
                  {/* Route path definitions and calm dashed corridor lines */}
                  {DIVISION_LOCATIONS.filter((d) => !d.isPrimaryHub).map(
                    (loc, index) => {
                      const isSelected = activeDivision.id === loc.id;
                      const showVehicle =
                        routeViewMode === 'all' || isSelected;
                      const midX = (DHAKA_HUB.x + loc.x) / 2;
                      const midY = (DHAKA_HUB.y + loc.y) / 2 - 50;
                      const pathD = `M ${DHAKA_HUB.x} ${DHAKA_HUB.y} Q ${midX} ${midY} ${loc.x} ${loc.y}`;
                      const pathId = `bd-route-${pulseSeed}-${loc.id}`;
                      const isPickup = index % 2 === 0;
                      const durationSec = (7.2 + (index % 3) * 1.1).toFixed(1);
                      const delaySec =
                        routeViewMode === 'all'
                          ? `${(index * 0.9).toFixed(1)}s`
                          : '0s';

                      return (
                        <g key={`route-${loc.id}`}>
                          {/* Clean white contrast halo */}
                          <path
                            d={pathD}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeOpacity={isSelected ? 0.92 : 0.7}
                            strokeWidth={isSelected ? 12 : 8}
                            strokeLinecap="round"
                          />
                          {/* Calm dashed highway route line */}
                          <path
                            id={pathId}
                            d={pathD}
                            fill="none"
                            stroke={isSelected ? '#F28C28' : '#102C4E'}
                            strokeOpacity={isSelected ? 0.95 : 0.6}
                            strokeWidth={isSelected ? 6 : 4}
                            strokeDasharray="14 10"
                            strokeLinecap="round"
                          />

                          {/* Slow-moving miniature Pickup or Truck gliding along the route */}
                          {showVehicle && (
                            <g className="map-moving-vehicle">
                              <g transform="translate(-18, -11)">
                                {isPickup ? (
                                  /* Small Commercial Pickup Silhouette */
                                  <g>
                                    <rect
                                      x="1"
                                      y="4"
                                      width="19"
                                      height="10"
                                      rx="2"
                                      fill="#F28C28"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.5"
                                    />
                                    <path
                                      d="M20 4 H28 L33 10 V14 H20 Z"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.5"
                                      strokeLinejoin="round"
                                    />
                                    <circle
                                      cx="8"
                                      cy="15"
                                      r="3.2"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="1.8"
                                    />
                                    <circle
                                      cx="27"
                                      cy="15"
                                      r="3.2"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="1.8"
                                    />
                                  </g>
                                ) : (
                                  /* Small Cargo Truck / Covered Van Silhouette */
                                  <g>
                                    <rect
                                      x="0"
                                      y="1"
                                      width="22"
                                      height="13"
                                      rx="2"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.5"
                                    />
                                    <path
                                      d="M22 5 H29 L34 10 V14 H22 Z"
                                      fill="#F28C28"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.5"
                                      strokeLinejoin="round"
                                    />
                                    <circle
                                      cx="7"
                                      cy="15.5"
                                      r="3.2"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="1.8"
                                    />
                                    <circle
                                      cx="27"
                                      cy="15.5"
                                      r="3.2"
                                      fill="#102C4E"
                                      stroke="#FFFFFF"
                                      strokeWidth="1.8"
                                    />
                                  </g>
                                )}
                              </g>
                              <animateMotion
                                dur={`${durationSec}s`}
                                begin={delaySec}
                                repeatCount="indefinite"
                                rotate="auto"
                              >
                                <mpath href={`#${pathId}`} />
                              </animateMotion>
                            </g>
                          )}
                        </g>
                      );
                    }
                  )}

                  {/* Subtle calm Dhaka hub pulse */}
                  <circle
                    cx={DHAKA_HUB.x}
                    cy={DHAKA_HUB.y}
                    r="34"
                    fill="none"
                    stroke="#F28C28"
                    strokeWidth="4.5"
                    className="animate-hub-ripple"
                  />

                  {/* Interactive Division Markers in Bangla */}
                  {DIVISION_LOCATIONS.map((loc) => {
                    const isSelected = activeDivision.id === loc.id;
                    const isDhaka = Boolean(loc.isPrimaryHub);

                    return (
                      <g
                        key={loc.id}
                        transform={`translate(${loc.x}, ${loc.y})`}
                        onClick={() => handleSelectDivision(loc)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`${loc.name} রুট দেখুন`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectDivision(loc);
                          }
                        }}
                      >
                        <circle
                          r={isDhaka ? 19 : isSelected ? 17 : 13}
                          fill={
                            isDhaka
                              ? '#102C4E'
                              : isSelected
                                ? '#F28C28'
                                : '#FFFFFF'
                          }
                          stroke={isDhaka ? '#F28C28' : '#102C4E'}
                          strokeWidth="5.5"
                        />

                        <g transform="translate(0, -32)">
                          <rect
                            x="-74"
                            y="-34"
                            width="148"
                            height="44"
                            rx="10"
                            fill={
                              isDhaka
                                ? '#102C4E'
                                : isSelected
                                  ? '#F28C28'
                                  : '#FFFFFF'
                            }
                            stroke={
                              isDhaka || isSelected ? '#FFFFFF' : '#102C4E'
                            }
                            strokeWidth="3"
                          />
                          <text
                            textAnchor="middle"
                            y="-5"
                            fill={
                              isDhaka || isSelected ? '#FFFFFF' : '#102C4E'
                            }
                            fontSize="26"
                            fontWeight="700"
                            style={{ fontFamily: 'Noto Sans Bengali, sans-serif' }}
                          >
                            {loc.name}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
