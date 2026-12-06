import React from 'react';
import { PhoneCall, MessageSquareText, CheckCircle2, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Contact Us',
      description: 'Call or WhatsApp Aslam Mobiles directly at 7904761412 or 8883871702.',
      icon: PhoneCall,
    },
    {
      number: '02',
      title: 'Tell Us Your Requirement',
      description: 'Share your mobile model, problem, accessory needed, or travel ticket booking details.',
      icon: MessageSquareText,
    },
    {
      number: '03',
      title: 'Get the Solution',
      description: 'Visit our shop on ECR Road, Senthalaippattinam or proceed with your confirmed repair service or ticket booking.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-20 bg-tech-circuit text-white border-y border-white/[0.06] relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-72 bg-electric-500/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyber-cyan bg-cyber-cyan/10 px-3.5 py-1.5 rounded-full border border-cyber-cyan/25">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight font-display">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Getting your phone serviced or booking digital services with Aslam Mobiles is easy and fast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 relative flex flex-col items-start group hover:bg-white/[0.06] hover:-translate-y-1 hover:border-cyber-cyan/40 transition-all duration-300 backdrop-blur-md"
              >
                <div className="flex items-center justify-between w-full mb-6">
                  <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-electric-400 font-mono tracking-tight">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-cyber-cyan flex items-center justify-center group-hover:scale-110 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 font-display">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
