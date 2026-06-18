/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { SERVICE_FAQS } from '../utils';
import { Send, HelpCircle, Mail, User, Terminal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactForm: React.FC = () => {
  const { contactSupport, addNotification } = useAppSystem();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  // Accordion state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      addNotification('Please enter all required ticket info.', 'error');
      return;
    }

    contactSupport(name, email, message);
    setName('');
    setEmail('');
    setMessage('');
    addNotification('Incident ticket uploaded safely to the CyberLabs queue!', 'success');
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section id="contact-and-faq" className="py-20 bg-gradient-to-b from-black to-slate-950 font-sans border-t border-purple-500/10 relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* FAQ Accordion Section (LEFT) */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <span className="px-3 py-1 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-950/40 border border-purple-500/20 rounded-full inline-block mb-3">
                Module-06: Intelligence Database
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Frequently Asked <span className="text-purple-400">Questions</span>
              </h2>
              <p className="text-gray-400 text-xs mt-2">
                Query our automated core database for information regarding billing rules, security guidelines, and Meta appeal procedures.
              </p>
            </div>

            <div className="space-y-3">
              {SERVICE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div 
                    key={idx}
                    className="rounded-xl border border-purple-500/10 bg-black/40 overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-4 flex justify-between items-center gap-3 hover:bg-purple-950/5 transition-colors cursor-pointer"
                    >
                      <span className="font-bold text-white text-xs sm:text-sm font-display tracking-wide">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-purple-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-purple-500/5 bg-[rgba(10,5,20,0.3)]"
                        >
                          <p className="p-4 text-xs text-gray-400 leading-relaxed font-sans">{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Secure Intake Support Box (RIGHT) */}
          <div className="lg:col-span-5 bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel glow-purple" id="support-intake-module">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold font-display text-white text-sm tracking-wide">Secured Ticket Intake</h3>
                <p className="text-[10px] text-gray-500 font-mono">Channel: incident-appeals-e2ee</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed mb-4 font-sans">
              Not registered? You can dispatch a secure question to our dispatch terminal and our safety responder will contact you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1.5 text-[10px] font-mono tracking-wider uppercase text-purple-400">YOUR FULL NAME</label>
                <div className="relative">
                  <User className="absolute w-4 h-4 left-3 top-3 text-purple-500/50" />
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-purple-500/20 bg-black/30 placeholder-gray-600 text-gray-100 glow-border-input text-xs"
                    id="input-contact-name"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-[10px] font-mono tracking-wider uppercase text-purple-400">DESIRED REPLY EMAIL</label>
                <div className="relative">
                  <Mail className="absolute w-4 h-4 left-3 top-3 text-purple-500/50" />
                  <input
                    type="email"
                    required
                    maxLength={120}
                    placeholder="yourname@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-purple-500/20 bg-black/30 placeholder-gray-600 text-gray-100 glow-border-input text-xs"
                    id="input-contact-email"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-[10px] font-mono tracking-wider uppercase text-purple-400">SECURED MESSAGE MATRIX</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Query parameters..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-purple-500/20 bg-black/30 placeholder-gray-600 text-gray-100 glow-border-input text-xs resize-none"
                  id="input-contact-msg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-90 text-white font-medium rounded-lg text-xs font-display flex items-center justify-center gap-1.5 shadow"
                id="btn-contact-submit"
              >
                <span>Dispatch Incident Ticket</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
