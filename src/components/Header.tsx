import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/transportData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'হোম' },
  { href: '#services', label: 'আমাদের সার্ভিস' },
  { href: '#vehicles', label: 'গাড়ি ভাড়া' },
  { href: '#fares', label: 'ভাড়ার ধারণা' },
  { href: '#contact', label: 'যোগাযোগ' },
] as const;

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavJump = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark with clean pickup truck emblem */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavJump('#home');
          }}
          className="inline-flex items-center gap-2.5 text-[#102C4E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] rounded-md py-1"
          aria-label="গাজী এন্টারপ্রাইজ হোম"
        >
          <span className="w-9 h-9 rounded-lg bg-[#102C4E] flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path
                d="M3 18V11.5C3 10.6716 3.67157 10 4.5 10H18.5V19H5.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18.5 12H23.6C24.22 12 24.79 12.34 25.08 12.88L27.7 17.6C27.9 17.95 28 18.35 28 18.75V19.5C28 20.05 27.55 20.5 27 20.5H25"
                stroke="#F28C28"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="21" r="2.5" stroke="#F28C28" strokeWidth="2" />
              <circle cx="22.5" cy="21" r="2.5" stroke="#F28C28" strokeWidth="2" />
              <path d="M11.5 21H20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#102C4E] whitespace-nowrap shrink-0">
            {BUSINESS_INFO.banglaName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-slate-700"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavJump(item.href);
              }}
              className="whitespace-nowrap shrink-0 py-1 text-slate-700 hover:text-[#102C4E] border-b-2 border-transparent hover:border-[#F28C28] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102C4E] focus-visible:ring-offset-2"
          >
            গাড়ি ভাড়া করুন
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#102C4E] hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav
            aria-label="মোবাইল নেভিগেশন"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col divide-y divide-slate-100"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavJump(item.href);
                }}
                className="py-3 text-base font-medium text-[#102C4E] hover:text-[#F28C28] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 pb-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full py-3 px-4 text-base font-semibold text-white bg-[#F28C28] hover:bg-[#DC7A19] rounded-lg transition-colors cursor-pointer"
              >
                গাড়ি ভাড়া করুন
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
