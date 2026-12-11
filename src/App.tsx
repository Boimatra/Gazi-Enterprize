import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { X, Zap } from 'lucide-react';
import { VEHICLES } from './data/transportData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SloganBanner } from './components/SloganBanner';
import { VehicleFleetSection } from './components/VehicleFleetSection';
import { ServicesSection } from './components/ServicesSection';
import { FareGuideSection } from './components/FareGuideSection';
import { BookingFormSection } from './components/BookingFormSection';
import { BangladeshMapSection } from './components/BangladeshMapSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { QuickBookingModal } from './components/QuickBookingModal';

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<string>(VEHICLES[0].name);
  const [pickupPrefill, setPickupPrefill] = useState<string>('');
  const [dropoffPrefill, setDropoffPrefill] = useState<string>('');
  const [isQuickModalOpen, setIsQuickModalOpen] = useState<boolean>(false);
  const [showDwellPrompt, setShowDwellPrompt] = useState<boolean>(false);
  const [dismissedDwellPrompt, setDismissedDwellPrompt] = useState<boolean>(false);

  // Respect >= 10s dwell + scroll interaction before showing gentle pop-out prompt
  useEffect(() => {
    if (dismissedDwellPrompt || isQuickModalOpen) return;

    let timerElapsed = false;
    let userScrolled = false;

    const tryShow = () => {
      if (timerElapsed && userScrolled && !dismissedDwellPrompt) {
        setShowDwellPrompt(true);
      }
    };

    const timer = window.setTimeout(() => {
      timerElapsed = true;
      tryShow();
    }, 12000);

    const onScroll = () => {
      if (window.scrollY > 450) {
        userScrolled = true;
        tryShow();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [dismissedDwellPrompt, isQuickModalOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToBooking = () => scrollToSection('booking');

  const handleSelectVehicle = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    scrollToBooking();
  };

  const handleQuickPopoutVehicle = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    setIsQuickModalOpen(true);
  };

  const handleSelectDivisionRoute = (
    cityName: string,
    role: 'pickup' | 'dropoff'
  ) => {
    if (role === 'pickup') {
      setPickupPrefill(cityName);
    } else {
      setDropoffPrefill(cityName);
    }
    scrollToBooking();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header onBookClick={scrollToBooking} />

        <main className="flex-1">
          <HeroSection
            onBookClick={scrollToBooking}
            onQuickPopoutClick={() => setIsQuickModalOpen(true)}
          />

          <SloganBanner
            onOpenQuickPopout={() => setIsQuickModalOpen(true)}
          />

          <VehicleFleetSection
            onSelectVehicle={handleSelectVehicle}
            onQuickPopoutVehicle={handleQuickPopoutVehicle}
          />

          <ServicesSection />

          <FareGuideSection onSelectVehicleForBooking={handleSelectVehicle} />

          <BookingFormSection
            selectedVehicle={selectedVehicle}
            pickupPrefill={pickupPrefill}
            dropoffPrefill={dropoffPrefill}
          />

          <BangladeshMapSection
            onSelectDivisionRoute={handleSelectDivisionRoute}
          />

          <WhyChooseSection />
          <HowItWorksSection />
          <ContactSection />
        </main>

        <Footer />
        <MobileActionBar onBookClick={scrollToBooking} />

        {/* Interactive Express Booking Pop-out Modal */}
        <QuickBookingModal
          isOpen={isQuickModalOpen}
          initialVehicle={selectedVehicle}
          onClose={() => setIsQuickModalOpen(false)}
        />

        {/* Gentle post-dwell & scroll pop-out invitation on desktop */}
        <AnimatePresence>
          {showDwellPrompt && !isQuickModalOpen && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:flex fixed bottom-22 right-6 z-40 max-w-xs bg-[#102C4E] text-white border border-white/15 rounded-xl p-4 shadow-2xl flex-col gap-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-display font-bold text-sm text-[#FBBF24]">
                  গাড়ি ও ভাড়া জানতে চান?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowDwellPrompt(false);
                    setDismissedDwellPrompt(true);
                  }}
                  aria-label="প্রম্পট বন্ধ করুন"
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                আপনার রুট ও গাড়ির ধরন জানিয়ে এখনই দ্রুত বুকিং পপ-আপ থেকে WhatsApp-এ যোগাযোগ করুন।
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowDwellPrompt(false);
                  setIsQuickModalOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>দ্রুত বুকিং পপ-আপ খুলুন</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
