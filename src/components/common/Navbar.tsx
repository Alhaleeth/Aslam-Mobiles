import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Smartphone, 
  Wrench, 
  Headphones, 
  Globe, 
  Menu, 
  X, 
  ChevronRight, 
  ClipboardList, 
  MapPin, 
  PhoneCall, 
  MessageCircle, 
  HelpCircle, 
  Image as GalleryIcon, 
  Info 
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { WhatsAppMessages, getWhatsAppUrl } from '../../utils/whatsapp';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop navigation links
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Mobiles', path: '/sales' },
    { name: 'Accessories', path: '/accessories' },
    { name: 'Digital Services', path: '/e-services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Mobile drawer links with dedicated icons
  const mobileDrawerLinks = [
    { name: 'Home', path: '/', icon: Smartphone },
    { name: 'Mobile Repair Services', path: '/services', icon: Wrench, badge: 'Expert' },
    { name: 'Smartphone Sales', path: '/sales', icon: Smartphone },
    { name: 'Accessories & Gadgets', path: '/accessories', icon: Headphones },
    { name: 'Digital & Travel Services', path: '/e-services', icon: Globe },
    { name: 'About Business & Owner', path: '/about', icon: Info },
    { name: 'Store Photo Gallery', path: '/gallery', icon: GalleryIcon },
    { name: 'Frequently Asked Questions', path: '/faq', icon: HelpCircle },
    { name: 'Contact & Store Location', path: '/contact', icon: MapPin },
  ];

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled ? 'px-3 sm:px-6 pt-2.5 sm:pt-3' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`transition-all duration-300 ${
            isScrolled
              ? 'max-w-6xl mx-auto bg-white/90 backdrop-blur-2xl border border-slate-200/80 rounded-full shadow-[0_12px_36px_-8px_rgba(9,19,22,0.14)] px-4 sm:px-6'
              : 'w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-subtle'
          }`}
        >
          <div className={`${isScrolled ? 'w-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
            <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-[72px]'}`}>
            
            {/* 1. Brand Logo: Mobile & Laptop Responsive Alignment */}
            <Link 
              to="/" 
              className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0" 
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="/logo-icon.png"
                alt="Aslam Mobiles Logo"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform duration-300"
              />
              <div>
                <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#0F172A] uppercase font-display leading-none block">
                  ASLAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-emerald-500">MOBILES</span>
                </span>
                <p className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5 hidden sm:block">
                  Sales • Service • Accessories
                </p>
              </div>
            </Link>

            {/* 2. Desktop Navigation: Reference-Style Pill Container */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 border border-slate-200/70 rounded-full p-1.5 shadow-subtle">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-1.5 rounded-full text-xs xl:text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 text-white font-semibold shadow-md shadow-teal-600/25 px-5'
                        : 'text-slate-800 hover:text-[#091316] hover:bg-white/75 font-medium'
                    }`}
                  >
                    {link.name}
                  </NavLink>
                );
              })}
            </nav>

            {/* 3. Right Action: Single clean CTA button for Laptop/Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link
                to="/service-request"
                className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 hover:from-teal-600 hover:to-emerald-400 shadow-md shadow-teal-600/25 transition-all hover:scale-[1.03] active:scale-95"
              >
                <ClipboardList className="w-3.5 h-3.5 text-white" />
                <span>Book Repair</span>
              </Link>
            </div>

            {/* 4. Mobile & Tablet Controls: Repair Quick Button + Hamburger Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <Link
                to="/service-request"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-teal-500 hover:from-teal-600 hover:to-teal-400 shadow-sm transition active:scale-95"
              >
                Repair
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full text-slate-700 hover:text-[#0F172A] bg-slate-100 border border-slate-200 hover:border-teal-400 focus:outline-none transition active:scale-95"
                aria-label="Toggle navigation drawer"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-teal-600" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            </div>
          </div>
        </div>
      </header>

      {/* 5. Mobile & Tablet Slide-out Drawer (Rendered OUTSIDE <header> for true viewport fixed stacking) */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="w-[85vw] max-w-sm bg-[#091316] border-l border-white/10 h-full max-h-screen flex flex-col justify-between shadow-2xl p-5 sm:p-6 overflow-y-auto animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                    <img src="/logo-icon.png" alt="Aslam Mobiles Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base leading-tight">ASLAM MOBILES</h3>
                    <p className="text-[10px] text-teal-300 font-medium">ECR Road, Senthalaippattinam</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white bg-white/[0.06] border border-white/10"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <nav className="space-y-1">
                {mobileDrawerLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                        isActive
                          ? 'bg-teal-500/15 text-teal-300 border border-teal-400/30'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-teal-300' : 'text-slate-400'}`} />
                        <span>{link.name}</span>
                      </div>
                      {link.badge ? (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                          {link.badge}
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-4 border-t border-white/10 space-y-3 mt-6">
              <Link
                to="/service-request"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-teal-700 to-teal-500 hover:from-teal-600 hover:to-teal-400 transition shadow-lg shadow-teal-600/20 active:scale-95"
              >
                <Wrench className="w-4 h-4" />
                <span>Request Mobile Repair</span>
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primary}`}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-2 rounded-xl text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition active:scale-95"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
                  <span>{BUSINESS_CONFIG.phones.primary}</span>
                </a>
                <a
                  href={getWhatsAppUrl(WhatsAppMessages.general())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="text-[10px] text-slate-400 text-center pt-1">
                📍 ECR Road, Senthalaippattinam • Peravurani (Tk)
              </p>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
