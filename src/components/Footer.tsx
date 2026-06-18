/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Sparkles, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Footer: React.FC = () => {
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (title: string, content: string) => {
    setModalTitle(title);
    setModalContent(content);
    setIsModalOpen(true);
  };

  const getAboutContent = () => `
ReviveHub is an independent cyber forensics, multi-platform API restoration, and profile identity protection collective based in New Delhi, India. 
We operate an authorized partner network, custom appeal templates, and compliance matrices designed to restore accidentally deactivated or wrongly suspended Instagram, Facebook, TikTok, WhatsApp, YouTube, and X (Twitter) accounts.

Our team has recovered over 14,000 active social channels since inception with a certified success rate. For questions, contact our priority group at support@revivehub.co.
  `;

  const getTermsContent = () => `
========================================
     TERMS & CONDITIONS - REVIVEHUB
========================================
1. Nature of Service: ReviveHub provides white-hat forensic API appeals, legal compliance templates, and administrative dispute procedures for Instagram, Facebook, TikTok, WhatsApp, YouTube, and Twitter accounts.
2. No Guarantee: While we maintain an unparalleled multi-platform success rate, appeals are finalized solely by the respective platform security architectures (Meta, ByteDance, Google, X Corp, etc.).
3. Guarantee Refund Policy: If we verify that your target account has been permanently purged/deleted from platform database servers and cannot be reinstated, a 100% plan refund is dispatched within 48-72 hours.
4. Privacy: We never ask for your account passwords. No credential sharing or risky logins are required.
  `;

  const getPrivacyContent = () => `
========================================
       PRIVACY DECLARATION POLICY
========================================
1. Raw Data Integrity: All target profile URLs, estimated follower metrics, phone numbers, email addresses, and support tickets submitted are strictly encrypted, stored locally in user sandboxes, and never sold to third-party ad networks.
2. Session Log Retention: Incident telemetry stays active on persistent local storage configurations to allow clients to download transaction invoice PDFs.
3. Cookies: Standard local caching identifiers are maintained solely for sandbox rendering preferences.
  `;

  return (
    <footer className="bg-black border-t border-purple-500/15 py-12 px-6 font-display font-medium">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-purple-400" />
            <span className="font-bold text-white text-xs tracking-wider">
              © 2026 REVIVEHUB CO.
            </span>
          </div>
          <span className="text-[10px] text-purple-400/80 tracking-widest uppercase font-bold md:border-l md:border-purple-500/20 md:pl-2">
            ALL RIGHTS RESERVED
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-[10px] sm:text-xs tracking-widest text-gray-400 uppercase font-semibold">
          <button 
            onClick={() => openModal('About ReviveHub', getAboutContent())}
            className="hover:text-purple-400 transition-colors cursor-pointer"
          >
            About Us
          </button>
          <button 
            onClick={() => openModal('Terms & Conditions', getTermsContent())}
            className="hover:text-purple-400 transition-colors cursor-pointer"
          >
            Terms & Conditions
          </button>
          <button 
            onClick={() => openModal('Privacy Protection Matrix', getPrivacyContent())}
            className="hover:text-purple-400 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <a href="#contact-and-faq" className="hover:text-purple-400 transition-colors cursor-pointer">
            Contact Support
          </a>
        </div>

        {/* Small Heart Accent */}
        <div className="text-[10px] tracking-wider text-purple-400/80 uppercase font-bold flex items-center gap-1.5 pl-2">
          <span>Protected by Meta Appeal Guard</span>
          <Heart className="w-3 h-3 text-purple-500 fill-purple-500 animate-pulse" />
        </div>
      </div>

      {/* Embedded Simple dialog overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full p-6 bg-slate-950 border border-purple-500/20 rounded-2xl glass-panel relative text-gray-300"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="font-display font-bold text-white text-lg tracking-tight mb-4 pr-6 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-purple-400" />
                <span>{modalTitle}</span>
              </h4>

              <pre className="text-xs font-mono bg-black/60 p-4 rounded-xl text-gray-300 leading-relaxed max-h-80 overflow-y-auto whitespace-pre-wrap">
                {modalContent}
              </pre>

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full mt-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg text-xs transition-colors"
              >
                Acknowledge Compliance
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
};
