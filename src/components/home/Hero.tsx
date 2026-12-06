import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MessageCircle, 
  Wrench, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Smartphone, 
  Cpu, 
  MapPin, 
  Zap 
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { WhatsAppMessages, getWhatsAppUrl } from '../../utils/whatsapp';
import { handleImageError } from '../../utils/imageFallback';

export const Hero: React.FC = () => {
  const whatsappUrl = getWhatsAppUrl(WhatsAppMessages.general());

  return (
    <section className="relative bg-gradient-to-br from-white via-indigo-50/40 to-violet-50/60 text-[#0F172A] overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 md:pt-20 md:pb-28 border-b border-slate-200/80">
      
      {/* Soft Studio Gradient Glows */}
      <div className="absolute -top-24 left-1/3 w-[500px] sm:w-[700px] h-[340px] bg-indigo-200/35 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-200/35 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badges: Category & Verified Location */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-slate-700 text-[11px] sm:text-xs font-semibold tracking-wide shadow-subtle">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Mobile Sales • Repair • E-Services</span>
              </div>

              <a
                href={BUSINESS_CONFIG.location.googleMapsDirectionsUrlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 hover:bg-indigo-100 text-[11px] sm:text-xs font-semibold transition"
                title="Open Aslam Mobiles on Google Maps"
              >
                <MapPin className="w-3.5 h-3.5 text-violet-600" />
                <span>ECR Road, Senthalaippattinam</span>
              </a>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-[3.75rem] font-extrabold tracking-tight text-[#0F172A] uppercase font-display leading-[1.05]">
                ASLAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">MOBILES</span>
              </h1>

              {/* Subheading */}
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 leading-snug font-display">
                {BUSINESS_CONFIG.subheading}
              </h2>
            </div>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {BUSINESS_CONFIG.description}
            </p>

            {/* Verified Location & Trust Highlights */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-x-6 text-xs text-slate-600 pt-4 border-t border-slate-200/80">
              <span className="flex items-center font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5 shrink-0" />
                <span className="truncate">Owner: <strong className="text-[#0F172A] ml-0.5">{BUSINESS_CONFIG.owner}</strong></span>
              </span>
              <span className="flex items-center font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5 shrink-0" />
                <span className="truncate">Helpline: <strong className="text-[#0F172A] ml-0.5">{BUSINESS_CONFIG.phones.primary}</strong></span>
              </span>
              <span className="flex items-center font-medium">
                <Zap className="w-4 h-4 text-indigo-600 mr-1.5 shrink-0" />
                <span>Display &amp; Glass Fix</span>
              </span>
              <span className="flex items-center font-medium text-indigo-700">
                <MapPin className="w-4 h-4 text-violet-600 mr-1.5 shrink-0" />
                <span>Peravurani (Tk)</span>
              </span>
            </div>

            {/* Hero CTA Buttons - Mobile stack, Tablet/Desktop row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
              {/* Button 1: Call Now */}
              <a
                href={`tel:${BUSINESS_CONFIG.phones.primary}`}
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center space-x-2 px-6 rounded-full text-sm font-bold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 shadow-subtle transition active:scale-95 group"
              >
                <Phone className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition" />
                <span>Call Now ({BUSINESS_CONFIG.phones.primary})</span>
              </a>

              {/* Button 2: WhatsApp Us */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center space-x-2 px-6 rounded-full text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition active:scale-95 group"
              >
                <MessageCircle className="w-4 h-4 fill-white/20 group-hover:scale-110 transition" />
                <span>WhatsApp Us</span>
              </a>

              {/* Button 3: Explore Services */}
              <Link
                to="/services"
                className="w-full sm:w-auto h-12 inline-flex items-center justify-center space-x-2 px-6 rounded-full text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/25 transition active:scale-95 group"
              >
                <Wrench className="w-4 h-4 group-hover:rotate-12 transition" />
                <span>Explore Services</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Visual Tech Showcase with Clean Studio Frame */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-4 lg:mt-0">
            <div className="relative w-full max-w-md">
              
              {/* Soft Studio Halo */}
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-indigo-400/25 via-violet-400/20 to-emerald-300/15 opacity-80 blur-2xl pointer-events-none"></div>

              {/* Main Showcase Image Card */}
              <div className="relative rounded-[1.75rem] overflow-hidden border border-slate-200/90 bg-white shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=80"
                  alt="Mobile Phone Diagnostics and Repair at Aslam Mobiles"
                  onError={(e) => handleImageError(e, 'repair')}
                  className="w-full h-64 sm:h-80 md:h-[26rem] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent"></div>

                {/* Bottom Overlay inside card */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 p-3.5 sm:p-4 rounded-2xl bg-white/95 border border-slate-200/80 backdrop-blur-xl shadow-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <a
                        href={BUSINESS_CONFIG.location.googleMapsDirectionsUrlPlaceholder}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] sm:text-[11px] font-semibold text-indigo-600 hover:text-violet-600 uppercase tracking-wider flex items-center truncate"
                      >
                        <MapPin className="w-3 h-3 mr-1 shrink-0 text-violet-600" />
                        <span>ECR Road, Senthalaippattinam</span>
                      </a>
                      <div className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5 truncate font-display">
                        Aslam Mobiles Tech Center
                      </div>
                    </div>
                    <Link
                      to="/service-request"
                      className="shrink-0 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white transition shadow-sm active:scale-95"
                    >
                      Book Repair
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Display & Glass Specialist */}
              <div className="hidden sm:flex absolute -top-4 -left-5 bg-white/95 border border-slate-200/90 p-3 rounded-2xl shadow-xl backdrop-blur-xl items-center space-x-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Specialization</div>
                  <div className="text-xs font-bold text-[#0F172A]">Display &amp; Glass Fix</div>
                </div>
              </div>

              {/* Floating Badge 2: Diagnostics & Fast Service */}
              <div className="hidden sm:flex absolute bottom-28 -right-5 bg-white/95 border border-slate-200/90 p-3 rounded-2xl shadow-xl backdrop-blur-xl items-center space-x-3 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Diagnostics</div>
                  <div className="text-xs font-bold text-[#0F172A]">Fast 30-Min Service</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
