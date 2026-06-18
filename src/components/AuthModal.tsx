/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { Shield, Sparkles, X, Mail, Phone, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const {
    loginError,
    registerUser,
    loginUser,
    addNotification,
  } = useAppSystem();

  const [isSignUp, setIsSignUp] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginUser(emailInput, passwordInput);
    if (success) {
      onClose();
      setEmailInput('');
      setPasswordInput('');
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = registerUser(nameInput, emailInput, phoneInput, passwordInput);
    if (success) {
      onClose();
      setNameInput('');
      setEmailInput('');
      setPhoneInput('');
      setPasswordInput('');
    }
  };

  const handleBypass = (role: 'admin' | 'client') => {
    if (role === 'admin') {
      setEmailInput('admin@cyb.com');
      setPasswordInput('admin@cyb#2255');
      const success = loginUser('admin@cyb.com', 'admin@cyb#2255');
      if (success) {
        onClose();
        setEmailInput('');
        setPasswordInput('');
      }
    } else {
      setEmailInput('client@cyberlabs.security');
      setPasswordInput('password123');
      const success = loginUser('client@cyberlabs.security', 'password123');
      if (success) {
        onClose();
        setEmailInput('');
        setPasswordInput('');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-md p-6 overflow-hidden rounded-2xl glass-panel-heavy glow-purple text-gray-100"
      >
        {/* Decorative ambient glowing backdrops */}
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-purple-800/10 blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute p-1.5 transition-colors duration-200 rounded-lg top-4 right-4 text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer z-10"
          id="btn-auth-close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6 text-center">
          <Logo size="lg" centered={true} className="mb-2" />
          <p className="mt-2 text-xs text-gray-400 font-sans tracking-wide">
            {isSignUp 
              ? 'Initialize secure user profile credentials to activate service' 
              : 'End-to-End Cryptographic Portal authentication'}
          </p>
        </div>

        {/* Custom Tab Switcher */}
        <div className="flex bg-black/40 p-1.5 rounded-lg border border-purple-500/10 mb-5 relative">
          <button
            onClick={() => setIsSignUp(false)}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all duration-200 cursor-pointer ${
              !isSignUp ? 'bg-purple-600/80 text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all duration-200 cursor-pointer ${
              isSignUp ? 'bg-purple-600/80 text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Register First
          </button>
        </div>

        {/* Error panel */}
        {loginError && (
          <div className="p-3 mb-4 text-xs font-mono border rounded-lg bg-red-950/40 border-red-500/30 text-red-300">
            ⚠️ AUTH ERROR: {loginError}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isSignUp ? (
            /* Login view */
            <motion.form
              key="signin"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onSubmit={handleLoginSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block mb-1.5 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Secure Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Security Passkey / Password
                </label>
                <div className="relative">
                  <Lock className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter security password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition-all duration-200 shadow-lg shadow-purple-600/20 hover:shadow-purple-600/30 text-xs font-sans flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                <span>Authorize secure tunnel</span>
                <ArrowRight className="w-4 h-4" />
              </button>


            </motion.form>
          ) : (
            /* Register view */
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onSubmit={handleSignUpSubmit}
              className="space-y-3.5"
            >
              <div>
                <label className="block mb-1 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="E.g. Muhammad Badsha"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="tel"
                    required
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+91 99999 88888"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-[10px] font-mono tracking-widest text-purple-400 uppercase">
                  Choose Password
                </label>
                <div className="relative">
                  <Lock className="absolute w-4 h-4 left-3.5 top-3.5 text-purple-500/50" />
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Choose a strong passkey"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/40 text-gray-100 placeholder-gray-600 glow-border-input text-xs font-sans"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-purple-650 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-200 shadow-lg text-xs font-sans flex items-center justify-center gap-1.5 cursor-pointer mt-3"
              >
                <span>Register & Create Tunnel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
