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
  const location = useLocation();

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
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-slate-200/80 transition-all shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* 1. Brand Logo: Mobile & Laptop Responsive Alignment */}
            <Link 
              to="/" 
              className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0" 
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform duration-300">
                <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-white font-black" />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F172A] uppercase font-display leading-none block">
                  ASLAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">MOBILES</span>
                </span>
                <p className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5">
                  Sales • Service • Accessories
                </p>
              </div>
            </Link>

            {/* 2. Desktop Navigation: Clean Pill Container */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 border border-slate-200/80 rounded-full px-1.5 py-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A] hover:bg-white/80'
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
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.03] active:scale-95"
              >
                <ClipboardList className="w-3.5 h-3.5 text-white" />
                <span>Book Repair</span>
              </Link>
            </div>

            {/* 4. Mobile & Tablet Controls: Repair Quick Button + Hamburger Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <Link
                to="/service-request"
                className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-sm transition active:scale-95"
              >
                Repair
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-700 hover:text-[#0F172A] bg-slate-100 border border-slate-200 hover:border-indigo-400 focus:outline-none transition active:scale-95"
                aria-label="Toggle navigation drawer"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-600" /> : <Menu className="w-5 h-5" />}
              </button>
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
            className="w-[85vw] max-w-sm bg-[#0B0F19] border-l border-white/10 h-full max-h-screen flex flex-col justify-between shadow-2xl p-5 sm:p-6 overflow-y-auto animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base leading-tight">ASLAM MOBILES</h3>
                    <p className="text-[10px] text-indigo-300 font-medium">ECR Road, Senthalaippattinam</p>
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
                          ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-400/30'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-300' : 'text-slate-400'}`} />
                        <span>{link.name}</span>
                      </div>
                      {link.badge ? (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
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
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                <Wrench className="w-4 h-4" />
                <span>Request Mobile Repair</span>
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primary}`}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-2 rounded-xl text-xs font-bold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition active:scale-95"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-indigo-300" />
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
