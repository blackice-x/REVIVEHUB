/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { getPriceBracketDetails, extractInstagramUsername } from '../utils';
import { Instagram, Facebook, MessageSquare, Youtube, Twitter, Video, HelpCircle, ArrowRight, Tag, CheckCircle2, Ticket, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PlatformType } from '../types';

interface PriceCheckerProps {
  onOpenAuth: () => void;
  onNavigateToDashboard: () => void;
}

export const PriceChecker: React.FC<PriceCheckerProps> = ({ onOpenAuth, onNavigateToDashboard }) => {
  const { currentUser, createOrder, coupons, addNotification } = useAppSystem();

  const [selectedPlatform, setSelectedPlatform] = useState<PlatformType>('instagram');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [followersInput, setFollowersInput] = useState('');
  const [extractedUser, setExtractedUser] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [calculatedBracket, setCalculatedBracket] = useState<any | null>(null);

  const handleUrlBlur = () => {
    if (instagramUrl) {
      if (selectedPlatform === 'instagram') {
        setExtractedUser(extractInstagramUsername(instagramUrl));
      } else {
        // Clean URL to segment
        const segments = instagramUrl.trim().split('/').filter(Boolean);
        const lastPart = segments[segments.length - 1] || 'profile';
        setExtractedUser(lastPart.split('?')[0]);
      }
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    
    const count = parseInt(followersInput.replace(/,/g, ''), 10);
    if (isNaN(count) || count < 0) {
      addNotification('Please enter a valid amount of followers.', 'error');
      return;
    }

    if (!instagramUrl) {
      addNotification('Please enter your Instagram Profile URL.', 'error');
      return;
    }

    const bracket = getPriceBracketDetails(count);
    setCalculatedBracket(bracket);
    setExtractedUser(extractInstagramUsername(instagramUrl));
    addNotification(`Pricing calculated for category: ${bracket.range}`, 'success');
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    const found = coupons.find(c => c.code === code);
    if (!found) {
      setCouponError('Invalid or corrupted coupon code entry.');
      setDiscountPercent(0);
    } else if (!found.isActive) {
      setCouponError('This coupon group is currently deactivated.');
      setDiscountPercent(0);
    } else {
      setDiscountPercent(found.discountPercent);
      addNotification(`Cyber Coupon Applied: ${found.code} (${found.discountPercent}% Discount!)`, 'success');
    }
  };

  const handleCheckout = () => {
    if (!currentUser) {
      addNotification('Please log in or authenticate your session to finalize your secure order.', 'info');
      onOpenAuth();
      return;
    }

    if (!calculatedBracket || !instagramUrl) return;

    const count = parseInt(followersInput.replace(/,/g, ''), 10);
    const orderCreated = createOrder(
      instagramUrl,
      count,
      calculatedBracket.recommendedPlan,
      discountPercent > 0 ? couponCode.trim().toUpperCase() : undefined,
      selectedPlatform
    );

    if (orderCreated) {
      // Clear checking states
      setInstagramUrl('');
      setFollowersInput('');
      setCouponCode('');
      setDiscountPercent(0);
      setCalculatedBracket(null);
      
      // Auto routing user to portal
      onNavigateToDashboard();
    }
  };

  // Pricing math
  const getPrices = () => {
    if (!calculatedBracket) return { base: 0, discount: 0, final: 0 };
    if (calculatedBracket.price === 'Custom') return { base: 'Custom', discount: 0, final: 'Custom' };

    const base = calculatedBracket.price as number;
    const discount = Math.round((base * discountPercent) / 100);
    const final = base - discount;
    return { base, discount, final };
  };

  const { base, discount, final } = getPrices();

  return (
    <div id="price-checker" className="py-20 bg-gradient-to-b from-black to-slate-950 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="px-3 py-1 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-950/40 border border-purple-500/20 rounded-full inline-block mb-3">
            Module-02: Instant Quote Tool
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
            Instant Recovery <span className="text-purple-400">Price Checker</span>
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Select your target social media platform to query our pricing engine and verify active security vectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Inputs Panel */}
          <div className="md:col-span-7 bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel glow-purple">
            {/* Platform Selection Switching Grid */}
            <div className="mb-5">
              <label className="block mb-2.5 text-[10px] font-mono uppercase tracking-widest text-purple-400">
                01. SELECT TARGET SECURITY PLATFORM
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'hover:border-pink-500/30 active:bg-pink-950/20' },
                  { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'hover:border-blue-500/30 active:bg-blue-950/20' },
                  { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare, color: 'hover:border-emerald-500/30 active:bg-emerald-950/20' },
                  { id: 'tiktok', name: 'TikTok', icon: Video, color: 'hover:border-cyan-500/30 active:bg-cyan-950/20' },
                  { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'hover:border-red-500/30 active:bg-red-950/20' },
                  { id: 'twitter', name: 'Twitter / X', icon: Twitter, color: 'hover:border-sky-500/30 active:bg-sky-950/20' },
                ].map(p => {
                  const IconComp = p.icon;
                  const isSelected = selectedPlatform === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedPlatform(p.id as PlatformType);
                        setExtractedUser('');
                        setCalculatedBracket(null);
                      }}
                      className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-200 ${
                        isSelected 
                          ? 'border-purple-500 bg-purple-950/30 text-white shadow-lg shadow-purple-650/10' 
                          : `border-purple-500/10 bg-black/30 text-gray-400 hover:text-white ${p.color}`
                      }`}
                    >
                      <IconComp className={`w-4 h-4 ${isSelected ? 'text-purple-400 scale-105' : 'text-gray-500'}`} />
                      <span className="text-[10px] tracking-wide font-sans">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleCalculate} className="space-y-4">
              <div>
                <label className="block mb-2 text-xs font-mono uppercase tracking-wider text-purple-400">
                  {selectedPlatform.toUpperCase()} Account URL / Profile Identification
                </label>
                <div className="relative">
                  {(() => {
                    const icons: Record<string, any> = {
                      instagram: Instagram,
                      facebook: Facebook,
                      whatsapp: MessageSquare,
                      tiktok: Video,
                      youtube: Youtube,
                      twitter: Twitter
                    };
                    const Placeholders: Record<string, string> = {
                      instagram: 'https://instagram.com/your_username',
                      facebook: 'https://facebook.com/your_profile',
                      whatsapp: '+91 99999 88888 (WhatsApp Line ID)',
                      tiktok: 'https://tiktok.com/@your_username',
                      youtube: 'https://youtube.com/@your_channel',
                      twitter: 'https://x.com/your_username'
                    };
                    const PlatformIcon = icons[selectedPlatform] || Globe;
                    return (
                      <>
                        <PlatformIcon className="absolute w-5 h-5 left-3 top-3 text-purple-500/50" />
                        <input
                          type={selectedPlatform === 'whatsapp' ? 'text' : 'url'}
                          required
                          placeholder={Placeholders[selectedPlatform]}
                          value={instagramUrl}
                          onChange={(e) => setInstagramUrl(e.target.value)}
                          onBlur={handleUrlBlur}
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/30 placeholder-gray-600 text-gray-100 glow-border-input text-sm font-sans"
                          id="input-checker-url"
                        />
                      </>
                    );
                  })()}
                </div>
                {extractedUser && (
                  <p className="mt-1 text-xs text-purple-400 font-mono">
                    Extracted Profile ID: <span className="text-white">@{extractedUser}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-xs font-mono uppercase tracking-wider text-purple-400">
                  Estimated Follower / Subscriber Count
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 15400"
                  value={followersInput}
                  onChange={(e) => setFollowersInput(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-2.5 rounded-lg border border-purple-500/20 bg-black/30 placeholder-gray-600 text-gray-100 glow-border-input text-sm font-sans"
                  id="input-checker-followers"
                />
                <p className="mt-1.5 text-[11px] text-gray-500 font-mono">
                  Base brackets: 0-5K (₹499), 5K-20K (₹999), 20K-50K (₹1,499), 50K-100K (₹2,499), 100K+ (Custom)
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition-all duration-200 shadow-md shadow-purple-600/10 text-sm font-display flex items-center justify-center gap-1.5"
                id="btn-checker-submit"
              >
                <span>Calculate Recovery Price</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Dynamic Results Overlay */}
          <div className="md:col-span-5 relative">
            <AnimatePresence mode="wait">
              {calculatedBracket ? (
                <motion.div
                  key="results-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-purple-950/15 border border-purple-500/30 rounded-2xl p-6 glass-panel glow-purple text-gray-200"
                >
                  <div className="flex justify-between items-center border-b border-purple-500/10 pb-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-white text-base">@ {extractedUser || 'Target Account'}</h4>
                      <p className="text-xs text-gray-400 font-mono">Followers: {parseInt(followersInput, 10).toLocaleString()}</p>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono tracking-wider font-semibold uppercase bg-purple-900/40 text-purple-300 border border-purple-500/30 rounded-md">
                      {calculatedBracket.recommendedPlan.toUpperCase()} TIER
                    </span>
                  </div>

                  {/* Pricing Overview */}
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Platform Scope:</span>
                      <span className="text-purple-400 uppercase font-bold">{selectedPlatform}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Normal Assessment:</span>
                      <span className="text-gray-300">
                        {base === 'Custom' ? 'Bespoke Assessment Required' : `₹${base}`}
                      </span>
                    </div>

                    {discountPercent > 0 && base !== 'Custom' && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Coupon ({discountPercent}%):</span>
                        <span>-₹{discount}</span>
                      </div>
                    )}

                    <div className="border-t border-purple-500/10 pt-3 flex justify-between items-baseline">
                      <span className="text-gray-400 font-sans text-xs">Dynamic Quote:</span>
                      <span className="text-2xl font-bold text-white font-display">
                        {final === 'Custom' ? 'Custom Quote' : `₹${final}`}
                      </span>
                    </div>
                  </div>

                  {/* Coupon Application Block */}
                  {base !== 'Custom' && (
                    <form onSubmit={handleApplyCoupon} className="mt-5 pt-4 border-t border-purple-500/10 space-y-2">
                      <div className="flex gap-2">
                        <div className="relative flex-grow">
                          <Tag className="absolute w-4 h-4 left-2.5 top-2.5 text-purple-500/60" />
                          <input
                            type="text"
                            placeholder="Enter Code (e.g. CYPWELCOME)"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-purple-500/10 bg-black/50 text-gray-100 placeholder-gray-600 font-sans text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs transition-all font-mono"
                        >
                          Apply
                        </button>
                      </div>

                      {couponError && (
                        <p className="text-[11px] font-mono text-red-400">{couponError}</p>
                      )}
                      {discountPercent > 0 && (
                        <p className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Cyber coupon validated successfully!</span>
                        </p>
                      )}
                    </form>
                  )}

                  {/* Pricing rules info */}
                  <div className="mt-6 pt-4 border-t border-purple-500/10">
                    <p className="text-[11px] text-gray-500 leading-relaxed font-sans mb-4">
                      {final === 'Custom'
                        ? 'Accounts exceeding 100K followers require manual priority escalations. Continue to queue your request for dedicated support call.'
                        : 'Submitting secure order will automatically configure your dedicated client portal for secure communications.'}
                    </p>

                    <button
                      onClick={handleCheckout}
                      className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-all text-xs font-sans shadow-lg shadow-purple-600/10 flex items-center justify-center gap-1.5"
                      id="btn-checker-checkout"
                    >
                      <span>
                        {final === 'Custom'
                          ? 'Request Custom Pricing Call'
                          : currentUser
                          ? 'Initialize Secured Recovery'
                          : 'Login & Clear Recovery Request'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Empty state / Welcome Result card */
                <div className="bg-black/20 border border-purple-500/5 hover:border-purple-500/10 transition-colors h-full rounded-2xl p-6 flex flex-col justify-center items-center text-center text-gray-400 py-16">
                  <div className="w-12 h-12 rounded-full bg-purple-950/20 border border-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
                    <Ticket className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-gray-200">Quote Breakdown</h4>
                  <p className="text-xs text-gray-500 max-w-xs mt-2 leading-relaxed">
                    Select your target platform and enter your profile parameters on the left to evaluate active cybersecurity vectors and request immediate appeal quotas.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
