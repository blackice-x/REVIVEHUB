/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Sparkles, ArrowDown, ArrowRight, Instagram, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollToPriceChecker: () => void;
  onScrollToContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToPriceChecker, onScrollToContact }) => {
  return (
    <header className="relative bg-black py-20 sm:py-28 overflow-hidden font-sans border-b border-purple-500/10">
      {/* Decorative ambient glowing matrices */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-indigo-800/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Overlay backdrops */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        {/* Dynamic Launch Badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-950/45 border border-purple-500/25 text-purple-300 rounded-full text-xs font-mono mb-6 mx-auto shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>Meta Appeal API Restoration Engine v3.4 Active</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white max-w-4xl mx-auto leading-none"
        >
          Recover Your Disabled <br />
          <span className="text-gradient font-extrabold flex items-center justify-center gap-2 mt-2">
            <Instagram className="w-8 h-8 sm:w-12 sm:h-12 text-purple-400" />
            Instagram Account
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
        >
          Fast and secure account recovery assistance with instant pricing. We leverage premium system APIs, white-hat legal escalations, and authorized Meta channels to restore your content safely.
        </motion.p>

        {/* Direct Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <button
            onClick={onScrollToPriceChecker}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-90 text-white font-semibold font-display rounded-lg transition-all shadow-lg shadow-purple-600/20 text-sm flex items-center justify-center gap-2 cursor-pointer"
            id="btn-hero-checker"
          >
            <span>Check Instant Pricing</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onScrollToContact}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 text-gray-300 font-medium rounded-lg border border-white/10 text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            id="btn-hero-contact"
          >
            <span>Contact Security Team</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Core Micro Trust Signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-purple-500/5 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-left"
        >
          <div className="flex gap-2.5 items-start">
            <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block text-sm font-display">100% Refundable</span>
              <span className="text-[11px] text-gray-500 block leading-tight font-sans">Full refund if restorable fail</span>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block text-sm font-display">No Passwords Required</span>
              <span className="text-[11px] text-gray-500 block leading-tight font-sans">Zero credential leaks risks</span>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block text-sm font-display">Fast Turnarounds</span>
              <span className="text-[11px] text-gray-500 block leading-tight font-sans">Accredited under 24 hours</span>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block text-sm font-display">Premium Encryption</span>
              <span className="text-[11px] text-gray-500 block leading-tight font-sans">E2EE communications channel</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};
