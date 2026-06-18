/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PRICING_PLANS } from '../utils';
import { ShieldCheck, Layers, Sparkles, Check, Info } from 'lucide-react';

interface PricingProps {
  onPlanSelect: (planType: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onPlanSelect }) => {
  return (
    <section id="pricing-plans" className="py-20 bg-black relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-950/40 border border-purple-500/20 rounded-full inline-block mb-3">
            Module-03: Forensics Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
            Comprehensive Recovery <span className="text-purple-400">Plans</span>
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Transparent Tiered structures scaled directly by account size complexity, appeal priority, and cybersecurity response time rules.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isMedium = plan.type === 'premium';
            const isPro = plan.type === 'pro';
            return (
              <div 
                key={plan.type}
                className={`rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative ${
                  isMedium 
                    ? 'border border-purple-500/40 bg-purple-950/10 glow-purple scale-102 lg:-translate-y-2' 
                    : isPro
                    ? 'border border-fuchsia-500/30 bg-fuchsia-950/5'
                    : 'border border-purple-500/10 bg-black/40'
                } hover:border-purple-500/30`}
              >
                {/* Popular Badge */}
                {isMedium && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono tracking-wider bg-purple-500 text-white uppercase shadow">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-sm font-bold font-display tracking-wide text-white">{plan.name}</h3>
                  <p className="text-[11px] text-gray-500 mt-1 leading-snug">{plan.description}</p>

                  {/* Pricing Matrix */}
                  <div className="my-5 flex items-baseline gap-1 bg-black/20 p-2.5 rounded-lg border border-purple-950/40">
                    <span className="text-2xl font-extrabold text-white font-display">
                      {typeof plan.price === 'number' ? `₹${plan.price}` : 'Custom'}
                    </span>
                    {typeof plan.price === 'number' && (
                      <span className="text-[10px] text-gray-500 font-mono">/one-time</span>
                    )}
                  </div>

                  {/* Features loop */}
                  <ul className="space-y-2 text-xs text-gray-400 my-4">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex gap-1.5 items-start">
                        <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onPlanSelect(plan.type)}
                  className={`w-full py-2.5 rounded-lg text-xs font-semibold font-display tracking-wide transition-all mt-6 cursor-pointer ${
                    isMedium 
                      ? 'bg-purple-600 hover:bg-purple-500 text-white shadow shadow-purple-600/10' 
                      : 'bg-white/5 hover:bg-white/10 text-gray-100 border border-white/10'
                  }`}
                >
                  Configure Quote
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
