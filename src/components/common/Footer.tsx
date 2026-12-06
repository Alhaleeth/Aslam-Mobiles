import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  User,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { WhatsAppMessages, getWhatsAppUrl } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mobile Repair Services', path: '/services' },
    { name: 'Mobile Sales', path: '/sales' },
    { name: 'Accessories', path: '/accessories' },
    { name: 'Digital & E-Services', path: '/e-services' },
    { name: 'Book Service Request', path: '/service-request' },
    { name: 'About Us', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#090D16] text-slate-400 border-t border-white/[0.08] pt-14 pb-24 md:pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean 4-Column Essential Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & Owner */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-icon.png" alt="Aslam Mobiles Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white uppercase tracking-wider font-display leading-none">
                  ASLAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">MOBILES</span>
                </h3>
                <p className="text-[11px] text-slate-400 font-medium mt-1">
                  Sales • Service • Accessories • E-Services
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted mobile sales, certified display & hardware repairs, genuine accessories, and digital services under one roof.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-300 pt-1">
              <User className="w-4 h-4 text-cyber-cyan shrink-0" />
              <span>
                Owner: <strong className="text-white font-semibold">{BUSINESS_CONFIG.owner}</strong>
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Contact Details
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-cyber-cyan mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <a
                    href={`tel:${BUSINESS_CONFIG.phones.primary}`}
                    className="block text-white font-semibold hover:text-cyber-cyan transition-colors"
                  >
                    {BUSINESS_CONFIG.phones.displayPrimary}
                  </a>
                  <a
                    href={`tel:${BUSINESS_CONFIG.phones.secondary}`}
                    className="block text-slate-300 font-medium hover:text-cyber-cyan transition-colors"
                  >
                    {BUSINESS_CONFIG.phones.displaySecondary}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MessageCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <a
                  href={getWhatsAppUrl(WhatsAppMessages.general())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
                >
                  WhatsApp: +91 {BUSINESS_CONFIG.whatsapp.number}
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Store Hours & Location */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Visit Store
            </h4>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-cyber-cyan mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300 font-medium">
                    {BUSINESS_CONFIG.location.addressPlaceholder}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.location.googleMapsDirectionsUrlPlaceholder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyber-cyan hover:underline mt-1 inline-block font-semibold"
                  >
                    Get Directions &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <div className="text-slate-400">
                  <div className="text-slate-200 font-medium">{BUSINESS_CONFIG.workingHours.days}</div>
                  <div>{BUSINESS_CONFIG.workingHours.timings}</div>
                  <div className="mt-0.5">Sun: {BUSINESS_CONFIG.workingHours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.08] text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {currentYear} <strong className="text-slate-300">ASLAM MOBILES</strong>. All rights reserved.
          </p>
          <span className="inline-flex items-center text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
            Genuine Spare Parts &amp; Certified Diagnostics
          </span>
        </div>
      </div>
    </footer>
  );
};
