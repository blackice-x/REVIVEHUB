/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { downloadOrderInvoicePDF } from '../utils';
import { 
  ShieldCheck, Clock, FileText, Send, Sparkles, Tag, ChevronRight, 
  HelpCircle, AlertCircle, RefreshCw, Layers, CheckCircle2, XCircle,
  Instagram, Facebook, MessageSquare, Youtube, Twitter, Video, Globe, LifeBuoy,
  Upload, MessageSquarePlus, User, Phone, Check, ChevronDown, ChevronUp, FileUp, Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PlatformType } from '../types';

const PlatformBadge: React.FC<{ platform?: string }> = ({ platform }) => {
  if (!platform) return null;
  const icons: Record<string, any> = {
    instagram: Instagram,
    facebook: Facebook,
    whatsapp: MessageSquare,
    tiktok: Video,
    youtube: Youtube,
    twitter: Twitter
  };
  const IconComp = icons[platform.toLowerCase()] || Globe;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-purple-950/40 border border-purple-500/20 text-purple-300 uppercase font-mono">
      <IconComp className="w-3.5 h-3.5 text-purple-400" />
      <span>{platform}</span>
    </span>
  );
};

const AccountRecoveryProgressBar: React.FC<{ status: string }> = ({ status }) => {
  const steps = [
    { label: 'Diagnostic', percent: 25 },
    { label: 'Verification', percent: 50 },
    { label: 'Appeal Vector', percent: 75 },
    { label: 'Sovereign Release', percent: 100 }
  ];

  let activeIndex = 0;
  let statusPercent = 15;
  let statusColor = 'from-purple-500 to-indigo-600';
  let statusText = 'Handshaking Security Vectors...';

  if (status === 'pending') {
    activeIndex = 0;
    statusPercent = 20;
    statusText = 'Queued on threat diagnostic matrices...';
  } else if (status === 'processing') {
    activeIndex = 1;
    statusPercent = 50;
    statusText = 'Analyst assessing lockout signature...';
  } else if (status === 'recovering') {
    activeIndex = 2;
    statusPercent = 75;
    statusText = 'Dispatching administrative appeals to respective platform servers...';
  } else if (status === 'secured') {
    activeIndex = 3;
    statusPercent = 100;
    statusColor = 'from-emerald-500 to-teal-500';
    statusText = 'Credentials verified and profile secured!';
  } else if (status === 'failed') {
    activeIndex = 3;
    statusPercent = 100;
    statusColor = 'from-red-600 to-rose-700';
    statusText = 'Platform gateway denied our handshake request.';
  } else if (status === 'refunded') {
    activeIndex = 3;
    statusPercent = 100;
    statusColor = 'from-slate-600 to-gray-500';
    statusText = 'Order aborted: Full payment credited back to client sandbox.';
  }

  return (
    <div className="space-y-4 my-5 bg-purple-950/15 border border-purple-500/10 p-5 rounded-2xl">
      <div className="flex justify-between items-center text-xs">
        <span className="font-mono text-purple-300 font-bold uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse inline-block" />
          <span>Restoration Status: {statusPercent}%</span>
        </span>
        <span className="text-[10.5px] text-gray-400 font-mono italic">{statusText}</span>
      </div>

      {/* Actual Progress Bar */}
      <div className="relative w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-purple-500/10 shadow-inner">
        <motion.div 
          className={`absolute left-0 top-0 h-full bg-gradient-to-r ${statusColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${statusPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* Stepper Grid Checkpoints */}
      <div className="grid grid-cols-4 gap-1 pt-1">
        {steps.map((st, idx) => {
          const isPassed = idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <div key={idx} className="text-center flex flex-col items-center">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                isPassed 
                  ? 'bg-purple-950 border-purple-400 text-purple-200 shadow-md shadow-purple-500/10 font-bold' 
                  : 'bg-black/60 border-purple-950 text-gray-600'
              }`}>
                {isPassed && idx < activeIndex ? '✓' : idx + 1}
              </div>
              <span className={`text-[10px] sm:text-[11px] mt-1.5 font-display tracking-wide uppercase block truncate max-w-full font-semibold ${
                isCurrent ? 'text-purple-300' : isPassed ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {st.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { 
    currentUser, 
    orders, 
    coupons,
    contactSupport, 
    addNotification, 
    notifications,
    tickets,
    addTicket,
    addTicketComment,
    addTicketAttachmentToTicket,
    updateProfileSettings
  } = useAppSystem();

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketPlatform, setTicketPlatform] = useState<PlatformType>('instagram');
  const [appliedCouponLocal, setAppliedCouponLocal] = useState('');

  // Expanded interaction logs state
  const [expandedTicketId, setExpandedTicketId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // User details configuration state
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  
  // Animation triggers
  const [profileSuccessAnim, setProfileSuccessAnim] = useState(false);
  const [ticketSuccessAnim, setTicketSuccessAnim] = useState(false);

  if (!currentUser) {
    return (
      <div className="py-24 text-center bg-slate-950 text-gray-400">
        <div className="max-w-md mx-auto p-6 bg-black/40 border border-purple-500/10 rounded-2xl">
          <AlertCircle className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold font-display text-white">Login Required</h3>
          <p className="mt-2 text-sm text-gray-400">
            Please log in or initialize secure Google credentials via the terminal button above to inspect your custom active dashboard.
          </p>
        </div>
      </div>
    );
  }

  // Filter orders registered to this user
  const userOrders = orders.filter(o => o.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  // Statistics
  const activeRestoresCount = userOrders.filter(o => ['pending', 'processing', 'recovering'].includes(o.status)).length;
  const securedRestoresCount = userOrders.filter(o => o.status === 'secured').length;
  const totalInvested = userOrders.reduce((sum, o) => sum + (o.finalPrice > 0 ? o.finalPrice : 0), 0);

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      addNotification('Please populate all secure fields of the support ticket.', 'error');
      return;
    }
    
    const success = addTicket(ticketSubject, ticketMessage, ticketPlatform);
    if (success) {
      setTicketSubject('');
      setTicketMessage('');
      setTicketSuccessAnim(true);
      setTimeout(() => setTicketSuccessAnim(false), 3000);
    }
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const success = updateProfileSettings(profileName, profilePhone);
    if (success) {
      setProfileSuccessAnim(true);
      setTimeout(() => setProfileSuccessAnim(false), 3000);
    }
  };

  const handleFileUpload = (file: File, ticketId: string) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      addNotification('File exceeds secure 3MB payload weight constraint.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const sizeStr = (file.size / 1024).toFixed(1) + ' KB';
      addTicketAttachmentToTicket(ticketId, {
        name: file.name,
        size: sizeStr,
        dataUrl,
        type: file.type
      });
      addNotification(`Cryptographic document "${file.name}" uploaded successfully!`, 'success');
    };
    reader.readAsDataURL(file);
  };

  // Status visual configurations
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending': 
        return { color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', text: 'Queue Pending', step: 1 };
      case 'processing': 
        return { color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', text: 'Handshake Assessment', step: 2 };
      case 'recovering': 
        return { color: 'text-purple-400 bg-purple-500/10 border-purple-500/20', text: 'Active Escalation', step: 3 };
      case 'secured': 
        return { color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30', text: 'Account Restored & Secured', step: 4 };
      case 'failed': 
        return { color: 'text-red-400 bg-red-500/10 border-red-500/20', text: 'Appeal Rejected', step: 4 };
      case 'refunded': 
        return { color: 'text-gray-400 bg-gray-500/10 border-gray-500/20', text: '100% Fees Cost Refunded', step: 4 };
      default: 
        return { color: 'text-gray-400 bg-gray-500/10 border-gray-500/20', text: 'Unknown', step: 1 };
    }
  };

  return (
    <div className="py-12 bg-slate-950 min-h-screen text-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        {/* Portal Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-purple-500/10 pb-6 mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest bg-purple-950/30 border border-purple-900/45 px-2.5 py-1 rounded">
              Status: ACTIVE ENCRYPTED TERMINAL
            </span>
            <h1 className="text-3xl font-bold font-display tracking-tight text-white mt-2">
              Welcome, <span className="text-purple-400">{currentUser.name}</span>
            </h1>
            <p className="text-xs text-gray-500 font-mono mt-1">Logged in account: {currentUser.email}</p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
            <span className="text-gray-400 uppercase">Secure clearance tier: {currentUser.role.toUpperCase()}</span>
          </div>
        </div>

        {/* Live system alert feeds */}
        {notifications.length > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 font-mono text-xs">
            <div className="text-purple-400 uppercase tracking-wider font-semibold mb-2">⚡ System Event Dispatcher (Real-time logs)</div>
            {notifications.map(n => (
              <div key={n.id} className="flex gap-2 items-center py-1 opacity-90 text-gray-300">
                <span className="text-gray-500">[{n.timestamp}]</span>
                <span className="text-white font-medium">{n.message}</span>
              </div>
            ))}
          </div>
        )}

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Active Recovery Timelines</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">{activeRestoresCount}</span>
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Fully Secured Profiles</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">{securedRestoresCount}</span>
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Consolidated Premium Investment</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">₹{totalInvested.toLocaleString()}</span>
              <FileText className="w-5 h-5 text-purple-400" />
            </div>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Available Security Promos</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">
                {coupons.filter(c => c.isActive).length}
              </span>
              <Tag className="w-5 h-5 text-purple-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Main layout splitting */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Active Restores and Billing */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel">
              <h2 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                <span>Active Account Restoration Subscriptions</span>
              </h2>

              {userOrders.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <AlertCircle className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                  <p className="text-sm font-sans">No recovery timelines registered on this keycard.</p>
                  <p className="text-xs mt-1 text-gray-600">Enter your URL into our price calculator on the home tab to initiate service.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {userOrders.map((order) => {
                    const conf = getStatusConfig(order.status);
                    return (
                      <div 
                        key={order.id} 
                        className="bg-purple-950/10 border border-purple-500/10 rounded-xl p-5 hover:border-purple-500/20 transition-all font-sans relative overflow-hidden"
                      >
                        {/* Top banner */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-mono text-purple-400">ORDER-ID: {order.id.toUpperCase()}</span>
                              <PlatformBadge platform={order.platform || 'instagram'} />
                            </div>
                            <h3 className="font-bold text-white text-base mt-0.5">@{order.username}</h3>
                            <p className="text-xs text-gray-500 font-mono mt-0.5">Target: {order.instagramUrl}</p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${conf.color}`}>
                              {conf.text}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Visual Progress Bar Component */}
                        <AccountRecoveryProgressBar status={order.status} />

                        {/* Detailed status logs */}
                        <div className="mt-4 pt-4 border-t border-purple-500/5">
                          <h4 className="text-xs font-semibold uppercase font-mono tracking-wider text-purple-400 mb-2">
                            Encrypted Security Agent Logs
                          </h4>
                          <div className="space-y-2 font-mono text-xs text-gray-400 bg-black/30 p-3 rounded-lg max-h-36 overflow-y-auto">
                            {order.statusHistory.map((step, idx) => (
                              <div key={idx} className="flex gap-2 items-start opacity-90">
                                <span className="text-purple-500 font-bold shrink-0">▸</span>
                                <div>
                                  <span className="text-gray-500">[{new Date(step.timestamp).toLocaleTimeString()}]</span>{' '}
                                  <span className="text-gray-200">({step.status.toUpperCase()})</span>{' '}
                                  <span>{step.note}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Invoice & pricing specs */}
                        <div className="mt-4 pt-4 border-t border-purple-500/5 flex flex-wrap justify-between items-center gap-3">
                          <div className="text-xs text-gray-400">
                            Price Paid: <strong className="text-white">₹{order.finalPrice}</strong>
                            {order.couponApplied && (
                              <span className="ml-2 text-emerald-400 font-mono">({order.couponApplied} Applied)</span>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => downloadOrderInvoicePDF(order)}
                              className="px-3.5 py-1.5 bg-purple-950/30 hover:bg-purple-950/60 text-purple-300 border border-purple-500/20 rounded-lg text-xs font-sans transition-all flex items-center gap-1.5"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Download Invoice</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right panel: Active discount list, Profile settings, and Support */}
          <div className="lg:col-span-4 space-y-6">
            {/* Coupon Vault Box */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel">
              <h2 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-1.5">
                <Tag className="w-5 h-5 text-purple-400" />
                <span>Cyber Promotion Vault</span>
              </h2>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed font-sans">
                Active valid discount rules to submit during price check-outs:
              </p>

              <div className="space-y-2 font-sans">
                {coupons.filter(c => c.isActive).map(cop => (
                  <div 
                    key={cop.code} 
                    className="p-2.5 rounded-lg border border-purple-500/10 bg-purple-950/5 hover:bg-purple-950/15 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-white px-1.5 py-0.5 bg-black/40 border border-purple-500/20 rounded">
                        {cop.code}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-1">{cop.description}</p>
                    </div>
                    <span className="text-xs font-bold font-mono text-emerald-400 shrink-0">
                      {cop.discountPercent}% OFF
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sovereign Profile settings configuration */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-bold font-display text-white">Sovereign Credentials</h2>
              </div>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed font-sans">
                Update your support clearance keycard identifiers and active contact details:
              </p>

              {/* Profile Credentials success animation */}
              <AnimatePresence>
                {profileSuccessAnim && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 mb-4 rounded-xl bg-purple-900/30 border border-purple-500/30 text-purple-200 font-semibold flex items-center gap-2.5 text-xs font-sans"
                    id="profile-success-dialog"
                  >
                    <Check className="w-4 h-4 text-emerald-400 animate-bounce shrink-0" />
                    <div>
                      <p className="text-purple-200 font-bold">Profile Credentials Updated</p>
                      <p className="text-[10px] text-gray-400 font-normal">Changes successfully committed!</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleProfileUpdate} className="space-y-3 text-xs font-sans">
                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    Display Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                    />
                    <User className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    Clearing Contact Phone
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                      placeholder="e.g. +91 99999 88888"
                    />
                    <Phone className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-purple-950/30 hover:bg-purple-900/40 text-purple-300 border border-purple-500/20 hover:border-purple-500/40 rounded-lg text-xs font-display tracking-wider uppercase font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkle className="w-3.5 h-3.5 text-purple-400" />
                  <span>Update Credentials</span>
                </button>
              </form>
            </div>

            {/* Direct Support Terminal & Live Tickets Tracker */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel space-y-6">
              <div>
                <h2 className="text-lg font-bold font-display text-white mb-1 flex items-center gap-2">
                  <LifeBuoy className="w-5 h-5 text-purple-400 animate-spin-slow" />
                  <span>Secured Support Desk</span>
                </h2>
                <p className="text-xs text-gray-400 leading-relaxed font-sans mt-1">
                  Submit critical recovery tickets directly to our threat response unit.
                </p>
              </div>

              {/* Support submission success animation */}
              <AnimatePresence>
                {ticketSuccessAnim && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 mb-1 rounded-xl bg-purple-900/30 border border-purple-500/30 text-purple-200 font-semibold flex items-center gap-2.5 text-xs font-sans"
                    id="ticket-success-dialog"
                  >
                    <Check className="w-4 h-4 text-emerald-400 animate-bounce shrink-0" />
                    <div>
                      <p className="text-purple-200 font-bold font-display">Support Ticket Dispatched</p>
                      <p className="text-[10px] text-gray-400 font-normal">Active threat monitoring queued!</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSupportSubmit} className="space-y-3 font-sans">
                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    Target Platform
                  </label>
                  <select
                    value={ticketPlatform}
                    onChange={(e) => setTicketPlatform(e.target.value as PlatformType)}
                    className="w-full px-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 text-xs focus:ring-1 focus:ring-purple-500"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube</option>
                    <option value="twitter">Twitter / X</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    Subject / Concern
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Code verification timeout bypass"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                    id="input-support-subject"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    Telemetry / Incident details
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Provide specific lockout messages, linked variables..."
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none"
                    id="input-support-msg"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-medium rounded-lg transition-colors text-xs font-display flex items-center justify-center gap-1.5 cursor-pointer"
                  id="btn-support-submit"
                >
                  <span>Dispatch Recovery Ticket</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* User Isolated Ticket Progress Log */}
              <div className="pt-4 border-t border-purple-500/10">
                <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-3 font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>My Filed Tickets ({tickets.filter(t => t.userId === currentUser.id || t.userEmail.toLowerCase() === currentUser.email.toLowerCase()).length})</span>
                </h3>

                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {(() => {
                    const userTickets = tickets.filter(t => t.userId === currentUser.id || t.userEmail.toLowerCase() === currentUser.email.toLowerCase());
                    if (userTickets.length === 0) {
                      return (
                        <p className="text-[11px] text-gray-600 font-sans italic py-2">No support tickets dispatched under this security clearing.</p>
                      );
                    }
                    return userTickets.map((t) => {
                      const isExpanded = expandedTicketId === t.id;
                      return (
                        <div 
                          key={t.id} 
                          className={`p-4 bg-black/40 border rounded-2xl transition-all duration-300 space-y-3 text-xs ${
                            isExpanded ? 'border-purple-500/30 bg-purple-950/10 ring-1 ring-purple-500/5' : 'border-purple-500/10 hover:border-purple-500/20'
                          }`}
                        >
                          <div 
                            onClick={() => {
                              setExpandedTicketId(isExpanded ? null : t.id);
                              setCommentText('');
                            }}
                            className="flex justify-between items-start gap-2 cursor-pointer group"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-950/40 px-1.5 py-0.5 rounded">{t.id.toUpperCase()}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                                  t.status === 'resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                  t.status === 'processing' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                                  'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}>
                                  {t.status}
                                </span>
                                <PlatformBadge platform={t.platform} />
                              </div>
                              <p className="font-bold text-gray-100 font-display text-xs group-hover:text-purple-300 transition-colors mt-1">{t.subject}</p>
                            </div>
                            <span className="text-gray-500 group-hover:text-purple-400 transition-colors p-1 shrink-0">
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </span>
                          </div>

                          <div className="text-gray-400 text-[10.5px] leading-relaxed italic bg-black/20 p-2.5 rounded-lg border border-purple-500/5">
                            <span className="text-[9px] font-mono block text-purple-400/70 not-italic uppercase font-bold mb-1">Incident Report:</span>
                            "{t.message}"
                          </div>

                          {!isExpanded && (
                            <button
                              type="button"
                              onClick={() => {
                                setExpandedTicketId(t.id);
                                setCommentText('');
                              }}
                              className="text-[10px] font-mono text-purple-400 hover:text-purple-300 font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                            >
                              <span>▸ View Dialogue & Upload Proofs</span>
                            </button>
                          )}

                          {isExpanded && (
                            <div className="space-y-4 pt-3 border-t border-purple-500/10">
                              {/* Secure identity proof file uploads */}
                              <div className="space-y-2 p-3.5 rounded-xl bg-purple-950/15 border border-purple-500/10">
                                <span className="text-[10px] font-mono font-bold text-purple-300 uppercase block tracking-wider">
                                  Identity Verification Proofs
                                </span>
                                <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                                  Submit copy of identification cards or error screenshots directly to active threat response agents.
                                </p>

                                {/* List existing files */}
                                {t.attachments && t.attachments.length > 0 && (
                                  <div className="space-y-1.5 mt-2">
                                    {t.attachments.map((file, fIdx) => (
                                      <div key={fIdx} className="p-2 rounded bg-black/50 border border-purple-500/10 flex items-center gap-2 overflow-hidden text-[10px]">
                                        {file.dataUrl && file.type.startsWith('image/') ? (
                                          <img 
                                            src={file.dataUrl} 
                                            alt={file.name} 
                                            className="w-8 h-8 rounded shrink-0 object-cover border border-purple-500/20" 
                                            referrerPolicy="no-referrer"
                                          />
                                        ) : (
                                          <div className="w-8 h-8 rounded bg-purple-950 flex items-center justify-center shrink-0">
                                            <FileUp className="w-4 h-4 text-purple-400" />
                                          </div>
                                        )}
                                        <div className="truncate flex-1">
                                          <p className="font-bold text-gray-200 truncate">{file.name}</p>
                                          <p className="text-gray-500 font-mono text-[9px]">{file.size}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* File selection zone */}
                                <div 
                                  className="border border-dashed border-purple-500/20 hover:border-purple-500/40 bg-black/40 p-4 rounded-lg text-center cursor-pointer transition-all relative flex flex-col items-center justify-center gap-1.5"
                                  onClick={() => document.getElementById(`file-id-${t.id}`)?.click()}
                                  onDragOver={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                  }}
                                  onDrop={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (e.dataTransfer.files?.length) {
                                      handleFileUpload(e.dataTransfer.files[0], t.id);
                                    }
                                  }}
                                >
                                  <input 
                                    id={`file-id-${t.id}`}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                      if (e.target.files?.length) {
                                        handleFileUpload(e.target.files[0], t.id);
                                      }
                                    }}
                                  />
                                  <FileUp className="w-4 h-4 text-purple-400 animate-pulse" />
                                  <span className="text-[10px] text-gray-300 font-medium">Click or Drag Image to upload verification file</span>
                                  <span className="text-[9px] text-gray-500 font-mono">PNG / JPG (Max 3MB ceiling)</span>
                                </div>
                              </div>

                              {/* Conversation history thread client side view */}
                              <div className="space-y-3">
                                <span className="text-[10px] font-mono font-bold text-purple-300 uppercase block tracking-wider">
                                  Secure Conversation Logs
                                </span>

                                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 bg-black/20 p-2 rounded-lg border border-purple-500/5">
                                  {/* Render initial support desc message representation if empty comments */}
                                  {(!t.comments || t.comments.length === 0) && (
                                    <div className="p-2 border border-purple-500/5 rounded bg-purple-950/5 text-[10.5px]">
                                      <p className="font-bold text-purple-400 mb-0.5">🛡️ System Dispatcher</p>
                                      <p className="text-gray-400 leading-relaxed">Direct telemetry diagnostic channel initialized. Awaiting lead response analyst feedback.</p>
                                    </div>
                                  )}

                                  {t.comments && t.comments.map((comment) => {
                                    const isAdmin = comment.senderRole === 'admin';
                                    return (
                                      <div 
                                        key={comment.id} 
                                        className={`p-2.5 rounded-lg border text-[10.5px] leading-relaxed ${
                                          isAdmin 
                                            ? 'bg-purple-950/20 border-purple-500/20 text-purple-300 ml-4' 
                                            : 'bg-black/40 border-purple-500/10 text-gray-300 mr-4'
                                        }`}
                                      >
                                        <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 mb-1">
                                          <span className={isAdmin ? 'text-purple-300 font-bold' : 'text-gray-400 font-bold'}>
                                            {isAdmin ? '🛡️ METASHIELD ANALYST' : `@${comment.senderName}`}
                                          </span>
                                          <span>{new Date(comment.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                        </div>
                                        <p className="text-gray-200">{comment.message}</p>
                                      </div>
                                    );
                                  })}
                                </div>

                                {/* Send follow-up comments form */}
                                <form 
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    if (!commentText.trim()) return;
                                    addTicketComment(t.id, commentText, 'user');
                                    setCommentText('');
                                    addNotification('Conversational comment dispatched!', 'success');
                                  }}
                                  className="flex gap-1.5"
                                >
                                  <input 
                                    type="text"
                                    required
                                    placeholder="Type secure reply to responder..."
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-purple-500/25 bg-black/60 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                                  />
                                  <button 
                                    type="submit"
                                    className="px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                                  >
                                    <Send className="w-3 h-3" />
                                  </button>
                                </form>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
