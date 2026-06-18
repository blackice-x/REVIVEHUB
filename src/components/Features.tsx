/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Calculator, Tag, Activity, Bell, Shield, Smartphone, Moon, HelpCircle, Send 
} from 'lucide-react';

export const Features: React.FC = () => {
  const highlights = [
    {
      icon: <Calculator className="w-5 h-5 text-purple-400" />,
      title: 'Instant Price Calculator',
      desc: 'Calculate precise recovery fees instantly based on active follower brackets.'
    },
    {
      icon: <Tag className="w-5 h-5 text-purple-400 animate-pulse" />,
      title: 'Coupon Code Support',
      desc: 'Submit discount campaign keys (e.g. CYPWELCOME) to shave up to 20% off your transaction.'
    },
    {
      icon: <Activity className="w-5 h-5 text-purple-400" />,
      title: 'Order Tracking Matrix',
      desc: 'Verify step-by-step progress lines directly on your centralized digital portal logs.'
    },
    {
      icon: <Bell className="w-5 h-5 text-purple-400" />,
      title: 'Simulated Notifications',
      desc: 'Receive immediate visual telemetry alerts notifying you of step clearances.'
    },
    {
      icon: <Shield className="w-5 h-5 text-purple-400" />,
      title: 'Secure Client Dashboard',
      desc: 'An end-to-end sandbox to download receipts, manage support messages, and monitor tickets.'
    },
    {
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      title: 'Mobile Responsive Stage',
      desc: 'Designed with precision to look visual on ultra-wide desktop blocks and organic phones.'
    },
    {
      icon: <Moon className="w-5 h-5 text-purple-400" />,
      title: 'Futuristic Dark Palette',
      desc: 'A complete custom glassmorphic canvas highlighted by high-contract purple glows.'
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-purple-400" />,
      title: 'Deep FAQ Section',
      desc: 'Answers to complex restoration guidelines, IP policies, and refund rules.'
    },
    {
      icon: <Send className="w-5 h-5 text-purple-400" />,
      title: 'Direct Responder Line',
      desc: 'Register priority security tickets directly reviewed by certified forensic appeal experts.'
    }
  ];

  return (
    <section id="features-highlights" className="py-20 bg-gradient-to-b from-slate-950 to-black border-t border-purple-500/10">
      <div className="max-w-6xl mx-auto px-4 font-sans">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-950/40 border border-purple-500/20 rounded-full inline-block mb-3">
            Module-04: System Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
            Forensic Defense <span className="text-purple-400">Features</span>
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Every recovery subscription is fortified by advanced communication pipelines, transparent calculators, and secure client sandboxes.
          </p>
        </div>

        {/* Features Bento list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((h, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-black/40 border border-purple-500/10 glass-card flex gap-4 transition-all hover:translate-y-[-2px] hover:bg-purple-950/5 duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-950/30 border border-purple-500/15 flex items-center justify-center shrink-0 glow-purple">
                {h.icon}
              </div>
              <div>
                <h4 className="font-bold text-white text-sm font-display tracking-wide">{h.title}</h4>
                <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
