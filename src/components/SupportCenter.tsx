/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { 
  ShieldCheck, Clock, FileText, Send, Sparkles, AlertCircle, RefreshCw, Layers, CheckCircle2, XCircle,
  Instagram, Facebook, MessageSquare, Youtube, Twitter, Video, Globe, LifeBuoy,
  Upload, MessageSquarePlus, User, Phone, Check, ChevronDown, ChevronUp, FileUp, Sparkle,
  Search, Shield, Eye, Download, X, HelpCircle, Filter, ArrowUpDown, Server, AlertTriangle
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
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold bg-purple-950/40 border border-purple-500/20 text-purple-300 uppercase font-mono tracking-wider">
      <IconComp className="w-3 h-3 text-purple-400" />
      <span>{platform}</span>
    </span>
  );
};

export const SupportCenter: React.FC = () => {
  const { 
    currentUser, 
    addNotification, 
    notifications, 
    tickets, 
    addTicket, 
    updateTicketReply, 
    updateTicketStatus, 
    addTicketComment,
    addTicketAttachmentToTicket
  } = useAppSystem();

  // Selected ticket for side workspace (admin or user side)
  const [selectedTicketId, setSelectedTicketId] = useState<string>('');
  
  // UI Inputs
  const [newSubject, setNewSubject] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newPlatform, setNewPlatform] = useState<PlatformType>('instagram');
  const [ticketSuccessAnim, setTicketSuccessAnim] = useState(false);

  // Comments & reply inputs
  const [commentText, setCommentText] = useState('');
  const [officialReplyText, setOfficialReplyText] = useState('');
  
  // Search & Filter controls
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'processing' | 'resolved'>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

  // Interactive Zoom Lightbox
  const [zoomedUrl, setZoomedUrl] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="py-24 text-center bg-slate-950 text-gray-400">
        <Server className="w-12 h-12 text-purple-500/20 mx-auto mb-4 animate-bounce" />
        <h2 className="text-xl font-bold font-display text-white">ACCESS BLOCKED</h2>
        <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto">
          Please secure login credentials via the terminal console interface before requesting decryption of the Support Portal.
        </p>
      </div>
    );
  }

  const isAdmin = currentUser.role === 'admin';

  // Handle Dispatch of ticket from user
  const handleUserTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newMessage.trim()) {
      addNotification('Please enter a valid Subject and Message details.', 'error');
      return;
    }
    const success = addTicket(newSubject, newMessage, newPlatform);
    if (success) {
      setNewSubject('');
      setNewMessage('');
      setTicketSuccessAnim(true);
      setTimeout(() => setTicketSuccessAnim(false), 3000);
    }
  };

  // Handle direct file uploads from user side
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

  // Safe subset isolation based on email
  const userTickets = isAdmin 
    ? tickets 
    : tickets.filter(t => t.userId === currentUser.id || t.userEmail.toLowerCase() === currentUser.email.toLowerCase());

  // Filtered ticket set
  const filteredTickets = userTickets
    .filter(t => {
      const matchSearch = 
        t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.message.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchStatus = statusFilter === 'all' || t.status === statusFilter;
      const matchPlatform = platformFilter === 'all' || t.platform === platformFilter;

      return matchSearch && matchStatus && matchPlatform;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const activeTicket = tickets.find(t => t.id === selectedTicketId);

  // Metric variables
  const countOpen = userTickets.filter(t => t.status === 'open').length;
  const countProcessing = userTickets.filter(t => t.status === 'processing').length;
  const countResolved = userTickets.filter(t => t.status === 'resolved').length;

  return (
    <div className="py-6 px-4 md:px-8 max-w-7xl mx-auto space-y-6" id="support-telemetry-portal">
      {/* Title & Stats Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-purple-500/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold uppercase tracking-widest">
            <Shield className="w-4 h-4 text-purple-500" />
            <span>Sovereign Security Framework</span>
          </div>
          <h1 className="text-3xl font-black font-display text-white tracking-tight mt-1">
            {isAdmin ? 'Threat Resolution Administration' : 'Secure Support center'}
          </h1>
          <p className="text-gray-400 text-xs mt-1 max-w-2xl font-sans">
            {isAdmin 
              ? 'Widescreen console to assess user accounts, process verification payloads, and issue cryptographic certificates.' 
              : 'Direct communication logs and account verification terminal. Interact live with our lead recovery engineers.'}
          </p>
        </div>

        {/* Dashboard Counter Widgets */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 font-mono text-center">
          <div className="bg-black/40 border border-amber-500/20 rounded-xl px-3 py-2.5 min-w-[80px] sm:min-w-[100px] glass-panel">
            <span className="block text-[9px] text-amber-400 font-bold uppercase tracking-wider">Open</span>
            <span className="text-xl sm:text-2xl font-black text-amber-200 block mt-0.5">{countOpen}</span>
          </div>
          <div className="bg-black/40 border border-blue-500/20 rounded-xl px-3 py-2.5 min-w-[80px] sm:min-w-[100px] glass-panel">
            <span className="block text-[9px] text-blue-400 font-bold uppercase tracking-wider">Processing</span>
            <span className="text-xl sm:text-2xl font-black text-blue-200 block mt-0.5">{countProcessing}</span>
          </div>
          <div className="bg-black/40 border border-emerald-500/20 rounded-xl px-3 py-2.5 min-w-[80px] sm:min-w-[100px] glass-panel">
            <span className="block text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Resolved</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-200 block mt-0.5">{countResolved}</span>
          </div>
        </div>
      </div>

      {/* FILTER CONTROLS TOOLBAR */}
      <div className="bg-purple-950/10 border border-purple-500/10 p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs font-sans">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          {/* Search bar */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by ID, email, subject message detail..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-purple-500/15 bg-black/60 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-purple-400/60" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-3 text-gray-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Status filters */}
          <div className="flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-xl border border-purple-500/10">
            <Filter className="w-3.5 h-3.5 text-purple-400 shrink-0 ml-1" />
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
                statusFilter === 'all' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-purple-300'
              }`}
            >
              All
            </button>
            {(['open', 'processing', 'resolved'] as const).map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  statusFilter === st 
                    ? st === 'resolved' ? 'bg-emerald-600 text-white' :
                      st === 'processing' ? 'bg-blue-600 text-white' :
                      'bg-amber-600 text-white' 
                    : 'text-gray-400 hover:text-purple-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end">
          {/* Platform filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-gray-400 text-[10px] uppercase font-mono tracking-wider">Platform:</span>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="px-3 py-1.5 bg-black/60 border border-purple-500/15 rounded-xl text-xs text-purple-300 focus:outline-none"
            >
              <option value="all">ALL PLATFORMS</option>
              <option value="instagram">Instagram</option>
              <option value="facebook">Facebook</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube</option>
              <option value="twitter">Twitter / X</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-black/60 border border-purple-500/15 rounded-xl text-xs text-purple-300 focus:outline-none"
            >
              <option value="newest">NEWEST FIRST</option>
              <option value="oldest">OLDEST FIRST</option>
            </select>
          </div>
        </div>
      </div>

      {/* PRIMARY WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: LIST FOR ADMIN OR SPLIT FORM+LIST FOR CLIENTS */}
        <div className={`${activeTicket ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-6 transition-all duration-300`}>
          
          {/* Ticket dispatch form for normal clients */}
          {!isAdmin && (
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-4">
                <MessageSquarePlus className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-bold font-display text-white">Escalate New Account Lockout Recovery</h2>
              </div>
              <p className="text-xs text-gray-400 mb-4 font-sans leading-relaxed">
                If automated procedures are restricted, initiate a direct hardware intervention escalation ticket.
              </p>

              <AnimatePresence>
                {ticketSuccessAnim && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 mb-4 rounded-xl bg-purple-900/30 border border-purple-500/30 text-purple-200 font-semibold flex items-center gap-2.5 text-xs font-sans"
                  >
                    <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
                    <div>
                      <p className="text-purple-200 font-bold font-display">Escalation Dispatch Engaged</p>
                      <p className="text-[10px] text-gray-400 font-normal">Sovereign recovery queue updated.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleUserTicketSubmit} className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Locked Channel System
                    </label>
                    <select
                      value={newPlatform}
                      onChange={(e) => setNewPlatform(e.target.value as PlatformType)}
                      className="w-full px-3 py-2 rounded-xl border border-purple-500/15 bg-black/60 text-white text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none cursor-pointer"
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
                      Threat Incident Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Code Verification Bypass Fail"
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-purple-500/15 bg-black/60 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    Full Telemetry Diagnostic Statement & lockout Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide specific details, e.g. dates locked out, associated emails, error codes received, and backup recovery keys."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-purple-500/15 bg-black/60 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold rounded-xl text-xs font-display tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-lg hover:shadow-purple-500/10"
                >
                  <span>Dispatch Intervention Request</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* TELEMETRY LIST OF TICKETS */}
          <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-purple-500/10">
              <h2 className="text-md font-bold font-display text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Escalation Queues ({filteredTickets.length})</span>
              </h2>
              {isAdmin && (
                <span className="text-[10px] font-mono text-purple-400 uppercase font-semibold">Admin clearance is active</span>
              )}
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {filteredTickets.length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-xs font-sans italic">
                  <AlertTriangle className="w-8 h-8 text-purple-500/20 mx-auto mb-2 animate-pulse" />
                  No tickets match the active search filter parameters.
                </div>
              ) : (
                filteredTickets.map((t) => {
                  const isSelected = selectedTicketId === t.id;
                  const latestComment = t.comments && t.comments.length > 0 
                    ? t.comments[t.comments.length - 1] 
                    : null;

                  return (
                    <div
                      key={t.id}
                      onClick={() => {
                        setSelectedTicketId(t.id);
                        setOfficialReplyText(t.reply || '');
                        setCommentText('');
                      }}
                      className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected 
                          ? 'bg-purple-950/20 border-purple-500 ring-1 ring-purple-500/10 shadow-lg' 
                          : 'bg-black/20 border-purple-500/5 hover:bg-purple-950/5 hover:border-purple-500/15'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-950/65 px-1.5 py-0.5 rounded border border-purple-500/10">
                            #{t.id.toUpperCase()}
                          </span>
                          {isAdmin && (
                            <span className="text-[10px] text-gray-500 block truncate max-w-[160px] font-mono mt-1">
                              {t.userEmail}
                            </span>
                          )}
                        </div>
                        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-bold uppercase shrink-0 tracking-widest ${
                          t.status === 'resolved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                          t.status === 'processing' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse' : 
                          'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {t.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mb-2">
                        <PlatformBadge platform={t.platform} />
                        {t.attachments && t.attachments.length > 0 && (
                          <span className="text-emerald-400 font-mono font-bold bg-emerald-950/50 px-2 py-0.5 rounded text-[10px] border border-emerald-500/15 flex items-center gap-1 shrink-0">
                            <FileText className="w-3 h-3" />
                            <span>{t.attachments.length} Specimen</span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-gray-200 font-display text-xs mb-1 truncate">
                        {t.subject}
                      </h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed italic line-clamp-2">
                        "{t.message}"
                      </p>

                      {latestComment && (
                        <div className="mt-3 p-2 rounded bg-black/40 border border-purple-500/5 text-[10px] text-gray-400 flex items-center gap-1.5 truncate">
                          <span className="font-mono text-purple-400 shrink-0 font-bold">
                            {latestComment.senderRole === 'admin' ? '🛡️ Analyst' : `@${latestComment.senderName}`}:
                          </span>
                          <span className="truncate italic">"{latestComment.message}"</span>
                        </div>
                      )}

                      {t.reply && (
                        <div className="mt-2.5 p-2 bg-emerald-950/15 border-l-2 border-emerald-500 text-emerald-300 rounded text-[10.5px] font-sans">
                          <strong className="text-emerald-200 font-semibold block mb-0.5">Verification Dispatch:</strong>
                          <span className="line-clamp-1 italic">"{t.reply}"</span>
                        </div>
                      )}

                      <div className="flex justify-end pt-2 mt-2 border-t border-purple-500/5 text-[9px] text-purple-400 hover:text-purple-300 transition-colors uppercase font-mono tracking-widest font-bold">
                        <span>{isSelected ? '■ Active Focused Workspace' : '▸ Engage Diagnostic Desk'}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE BIG SCREEN WORKSPACE PANEL */}
        {activeTicket ? (
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-black/40 border border-purple-500/20 rounded-2xl p-6 glass-panel space-y-6 relative overflow-hidden" id="workspace-big-screen">
              <div className="absolute top-0 right-0 w-44 h-44 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
              
              {/* Workspace Header */}
              <div className="flex justify-between items-start flex-wrap gap-3 pb-4 border-b border-purple-500/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-950/60 px-2 py-1 rounded border border-purple-500/15">
                      TASK ESCALATION CORE: #{activeTicket.id.toUpperCase()}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider ${
                      activeTicket.status === 'resolved' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25' : 
                      activeTicket.status === 'processing' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25 animate-pulse' : 
                      'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                    }`}>
                      {activeTicket.status}
                    </span>
                    <PlatformBadge platform={activeTicket.platform} />
                  </div>
                  <h2 className="text-xl font-bold font-display text-white mt-2 leading-tight">
                    {activeTicket.subject}
                  </h2>
                  <div className="flex items-center gap-1 text-[10.5px] text-gray-400 font-sans mt-1">
                    <User className="w-3.5 h-3.5 text-purple-400" />
                    <span>Client: <strong className="text-gray-300">{activeTicket.userEmail}</strong></span>
                    <span className="mx-1 text-gray-600">•</span>
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    <span className="font-mono text-[9.5px]">
                      {new Date(activeTicket.createdAt).toLocaleDateString()} {new Date(activeTicket.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedTicketId('')}
                  className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                  title="Close workspace focus"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status lifecycle modifications (Admin ONLY) */}
              {isAdmin && (
                <div className="bg-purple-950/15 border border-purple-500/20 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="text-[10px] font-mono text-purple-300 font-bold uppercase tracking-widest block">
                      Analyst Deployment Controls
                    </span>
                    <span className="text-[10px] text-gray-400 font-sans">Toggle dispatch state instantly:</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['open', 'processing', 'resolved'] as const).map(st => (
                      <button
                        key={st}
                        onClick={() => updateTicketStatus(activeTicket.id, st)}
                        className={`py-2 px-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                          activeTicket.status === st 
                            ? st === 'resolved' ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-inner' :
                              st === 'processing' ? 'bg-blue-950/80 text-blue-400 border-blue-500/40 animate-pulse' :
                              'bg-amber-950/80 text-amber-400 border-amber-500/40'
                            : 'bg-black/40 hover:bg-black text-gray-500 border-purple-500/5'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Original reported description */}
              <div className="bg-black/50 border border-purple-500/5 p-4 rounded-xl space-y-2">
                <span className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-widest block">
                  Original Telemetry Threat Incident Diagnostics
                </span>
                <p className="text-xs text-gray-200 leading-relaxed italic bg-purple-950/5 p-3 rounded-lg border border-purple-500/10 font-sans">
                  "{activeTicket.message}"
                </p>
              </div>

              {/* SPECIMEN ATTACHMENTS VIEWPORT & FILE DROPNZONE */}
              <div className="bg-black/50 border border-purple-500/5 p-4 rounded-xl space-y-4">
                <div className="flex justify-between items-center text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest">
                  <span>SECURE IDENTITY VERIFICATION CREDENTIALS ({activeTicket.attachments?.length || 0})</span>
                  <span className="text-gray-500 text-[9px] normal-case">PNG/JPG spec. (Ceiling 3MB)</span>
                </div>

                {(!activeTicket.attachments || activeTicket.attachments.length === 0) ? (
                  <p className="text-xs text-gray-500 italic block py-2 text-center border border-dashed border-gray-900 rounded-lg">
                    No active verification payload files or photo keycards uploaded for this incident.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                    {activeTicket.attachments.map((file, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setZoomedUrl(file.dataUrl)}
                        className="group p-2.5 rounded-xl bg-purple-950/15 hover:bg-purple-950/30 border border-purple-500/10 hover:border-purple-500/30 flex items-center gap-2 cursor-pointer transition-all overflow-hidden"
                      >
                        {file.dataUrl && file.type.startsWith('image/') ? (
                          <div className="w-11 h-11 rounded-lg overflow-hidden border border-purple-500/25 bg-black shrink-0 relative">
                            <img 
                              src={file.dataUrl} 
                              alt={file.name} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <Eye className="w-3.5 h-3.5 text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="w-11 h-11 rounded-lg bg-purple-950 flex items-center justify-center shrink-0 border border-purple-500/15">
                            <FileText className="w-5 h-5 text-purple-400" />
                          </div>
                        )}
                        <div className="truncate flex-1 font-sans">
                          <p className="font-bold text-xs text-gray-200 truncate group-hover:text-purple-300 transition-colors">
                            {file.name}
                          </p>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                            {file.size} • {file.type.split('/')[1]?.toUpperCase() || 'DOCUMENT'}
                          </p>
                        </div>
                        <Eye className="w-4 h-4 text-gray-500 group-hover:text-purple-400 shrink-0 mr-1" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload mechanism for clients in the same portal */}
                {!isAdmin && (
                  <div 
                    className="border border-dashed border-purple-500/25 hover:border-purple-500/50 bg-black/40 p-5 rounded-xl text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5"
                    onClick={() => document.getElementById(`workspace-file-upload`)?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (e.dataTransfer.files?.length) {
                        handleFileUpload(e.dataTransfer.files[0], activeTicket.id);
                      }
                    }}
                  >
                    <input 
                      id="workspace-file-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.length) {
                          handleFileUpload(e.target.files[0], activeTicket.id);
                        }
                      }}
                    />
                    <FileUp className="w-5 h-5 text-purple-400 animate-pulse" />
                    <span className="text-xs text-gray-300 font-semibold">
                      Drag & Drop identity credentials or error snapshots here
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      Accepts PNG / JPG formats up to 3MB constraint
                    </span>
                  </div>
                )}
              </div>

              {/* SECURE CHAT THREAD DIALOGUE LOGS (Both client & admin live comment flow) */}
              <div className="bg-black/50 border border-purple-500/5 p-4 rounded-xl space-y-3">
                <span className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-widest block">
                  Interactive Live Countermeasure Thread Dialogue
                </span>

                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 bg-black/30 p-3 rounded-lg border border-purple-500/5">
                  {(!activeTicket.comments || activeTicket.comments.length === 0) && (
                    <div className="p-3 border border-purple-500/5 rounded bg-purple-950/5 text-xs text-gray-500 text-center italic">
                      No dialog sessions dispatched yet. System dispatcher telemetry link is online.
                    </div>
                  )}

                  {activeTicket.comments && activeTicket.comments.map((comment) => {
                    const commentIsAdmin = comment.senderRole === 'admin';
                    return (
                      <div 
                        key={comment.id}
                        className={`p-3 rounded-xl border text-xs leading-relaxed transition-all ${
                          commentIsAdmin 
                            ? 'bg-purple-950/20 border-purple-500/15 text-purple-100 ml-6 sm:ml-12 shadow-sm' 
                            : 'bg-black/40 border-purple-500/5 text-gray-200 mr-6 sm:mr-12 shadow-sm'
                        }`}
                      >
                        <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 mb-1">
                          <span className={`${commentIsAdmin ? 'text-purple-300 font-bold' : 'text-gray-400 font-semibold'}`}>
                            {commentIsAdmin ? '🛡️ METASHIELD ANALYST' : `@${comment.senderName}`}
                          </span>
                          <span>
                            {new Date(comment.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                        <p className="font-sans leading-relaxed text-gray-100">
                          {comment.message}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Dispatch comment inputs */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!commentText.trim()) return;
                    addTicketComment(activeTicket.id, commentText, isAdmin ? 'admin' : 'user');
                    setCommentText('');
                    addNotification('Secure dialogue message dispatched!', 'success');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    required
                    placeholder={isAdmin ? "Respond back to client escalation..." : "Type reply to security analyst..."}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-purple-500/20 bg-black/60 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                  <button
                    type="submit"
                    className="px-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center shrink-0 cursor-pointer hover:shadow-md hover:shadow-purple-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

              {/* OFFICIAL RESOLUTION DISPATCH (Both can view, Admin writes, Client reads) */}
              {isAdmin ? (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!officialReplyText.trim()) {
                      addNotification('Please specify resolution details.', 'error');
                      return;
                    }
                    updateTicketReply(activeTicket.id, officialReplyText);
                    setOfficialReplyText('');
                    addNotification('Verification dispatch successfully completed!', 'success');
                  }}
                  className="space-y-3 bg-gradient-to-br from-purple-950/10 to-indigo-950/10 p-4 rounded-xl border border-purple-500/10"
                >
                  <div>
                    <label className="block mb-1 text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest">
                      Official Resolution Summary & Dispatch
                    </label>
                    <p className="text-[10px] text-gray-500 font-sans mb-2">
                      Will format and finalize the certificate, locking the customer status widget as <strong className="text-emerald-400">resolved</strong>.
                    </p>
                    <textarea
                      rows={3}
                      required
                      placeholder="e.g., Code verification bypassed, active backup keys updated on live server. Logged-in success authenticated."
                      value={officialReplyText}
                      onChange={(e) => setOfficialReplyText(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-purple-500/15 bg-black/50 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none"
                    />
                  </div>

                  <div className="flex justify-between items-center gap-4 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedTicketId('')}
                      className="text-xs text-gray-500 hover:text-white underline font-mono tracking-wider cursor-pointer"
                    >
                      Clear Workspace focus
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 text-white rounded-xl text-xs font-bold font-display tracking-widest uppercase transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Lock Resolution</span>
                    </button>
                  </div>
                </form>
              ) : (
                activeTicket.reply && (
                  <div className="bg-emerald-950/10 border-l-4 border-emerald-500 p-4 rounded-r-xl space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>OFFICIAL VERIFICATION DISPATCH DEPLOYED</span>
                    </div>
                    <p className="text-xs text-gray-200 leading-relaxed font-sans font-semibold">
                      "{activeTicket.reply}"
                    </p>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                      This escalation has been marked as fully cleared. Under active monitoring.
                    </p>
                  </div>
                )
              )}

            </div>
          </div>
        ) : null}

      </div>

      {/* LIGHTBOX FOR CREDENTIAL SPECIMENS */}
      {zoomedUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md">
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-purple-500/20 bg-black flex flex-col">
            <button 
              onClick={() => setZoomedUrl(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black text-white/80 hover:text-white transition-all cursor-pointer z-10"
              title="Close image"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex-1 overflow-auto p-6 flex justify-center items-center">
              <img 
                src={zoomedUrl} 
                alt="Verification Proof Payload Zoomed" 
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-purple-950/20 border-t border-purple-500/10 px-6 py-4 flex justify-between items-center text-xs">
              <span className="font-mono text-purple-300">SECURE DISPATCH INTERACTION VERIFICATION SPECIMEN</span>
              <a 
                href={zoomedUrl} 
                download={`verification_spectator_${selectedTicketId || 'payload'}.png`}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save to File System</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
