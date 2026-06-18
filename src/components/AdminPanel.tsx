/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppSystem } from '../context/StateContext';
import { generateRandomCouponCode } from '../utils';
import { OrderStatus, PlanType } from '../types';
import { 
  Users, TrendingUp, DollarSign, Tag, Settings, Layers, ListFilter,
  PlusCircle, RefreshCw, CheckCircle, Trash2, Edit3, ShieldAlert,
  Send, Eye, Download, User, Clock, FileText, CheckSquare, MessageSquare, X, Shield, ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';

export const AdminPanel: React.FC = () => {
  const {
    currentUser,
    users,
    orders,
    coupons,
    pricingRules,
    updateOrderStatus,
    addCoupon,
    toggleCouponStatus,
    deleteCoupon,
    updatePricingRule,
    addNotification,
    tickets,
    updateTicketReply,
    updateTicketStatus,
    addTicketComment,
    auditLogs
  } = useAppSystem();

  // Selected Order for modification
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [newStatus, setNewStatus] = useState<OrderStatus>('processing');
  const [statusNote, setStatusNote] = useState('');

  // Ticket states
  const [selectedTicketId, setSelectedTicketId] = useState('');
  const [adminReplyText, setAdminReplyText] = useState('');
  const [adminCommentText, setAdminCommentText] = useState('');
  const [zoomedAttachmentUrl, setZoomedAttachmentUrl] = useState<string | null>(null);
  const [ticketSearch, setTicketSearch] = useState('');
  const [ticketStatusFilter, setTicketStatusFilter] = useState<'all' | 'open' | 'processing' | 'resolved'>('all');
  const [activeSupportSubTab, setActiveSupportSubTab] = useState<'tickets' | 'compliance_logs'>('tickets');

  // New Coupon Form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState<number>(10);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Pricing Form
  const [editPricePlan, setEditPricePlan] = useState<PlanType>('basic');
  const [editPriceValue, setEditPriceValue] = useState<string>('499');

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="py-24 text-center bg-slate-950 text-gray-400 font-sans">
        <div className="max-w-md mx-auto p-6 bg-black/40 border border-red-500/10 rounded-2xl">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold font-display text-white">Access Denied</h3>
          <p className="mt-2 text-sm text-gray-400">
            Administrative clearance required. Please log in with the administrator profile from the security terminal to access control mechanisms.
          </p>
          <p className="mt-4 text-xs text-red-400 font-mono">
            Requires email matching muhammadbadsha12378@gmail.com
          </p>
        </div>
      </div>
    );
  }

  // Analytics helper calculations
  const totalUsers = users.length;
  const totalOrdersCount = orders.length;
  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid' && o.finalPrice > 0)
    .reduce((sum, o) => sum + o.finalPrice, 0);

  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const processingCount = orders.filter(o => o.status === 'processing').length;
  const recoveringCount = orders.filter(o => o.status === 'recovering').length;
  const securedCount = orders.filter(o => o.status === 'secured').length;
  const failedCount = orders.filter(o => o.status === 'failed' || o.status === 'refunded').length;

  const handleUpdateStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) {
      addNotification('Select an order target first.', 'error');
      return;
    }
    updateOrderStatus(selectedOrderId, newStatus, statusNote);
    setStatusNote('');
  };

  const handleAdminReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId) {
      addNotification('Select a ticket target first.', 'error');
      return;
    }
    if (!adminReplyText.trim()) {
      addNotification('Please write a valid reply body.', 'error');
      return;
    }
    updateTicketReply(selectedTicketId, adminReplyText);
    setAdminReplyText('');
    addNotification('Ticket resolved and responder response dispatched!', 'success');
  };

  const handleAddCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let code = newCouponCode.trim().toUpperCase();
    if (!code) {
      addNotification('Enter code or generate random code.', 'error');
      return;
    }

    const completed = addCoupon(code, newCouponDiscount, newCouponDesc || 'Manual Campaign Promotion');
    if (completed) {
      setNewCouponCode('');
      setNewCouponDesc('');
    }
  };

  const handlePriceUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const val = editPriceValue.trim();
    const matchVal = val.toLowerCase() === 'custom' ? 'Custom' : parseInt(val, 10);
    
    if (matchVal !== 'Custom' && (isNaN(matchVal) || matchVal <= 0)) {
      addNotification('Please enter a valid numeric pricing rule or Custom value.', 'error');
      return;
    }

    updatePricingRule(editPricePlan, matchVal);
  };

  const triggerRandomCodeGeneration = () => {
    setNewCouponCode(generateRandomCouponCode());
  };

  // Support ticket analytics & filtering
  const totalTickets = tickets.length;
  const activeTicketsCount = tickets.filter(t => t.status !== 'resolved').length;
  const resolvedTicketsCount = tickets.filter(t => t.status === 'resolved').length;
  const resolutionPercent = totalTickets > 0 ? Math.round((resolvedTicketsCount / totalTickets) * 100) : 0;

  const filteredTickets = tickets.filter(t => {
    const query = ticketSearch.toLowerCase().trim();
    const matchesSearch = !query || 
                          t.id.toLowerCase().includes(query) ||
                          t.userEmail.toLowerCase().includes(query) ||
                          t.subject.toLowerCase().includes(query) ||
                          t.message.toLowerCase().includes(query);
    const matchesStatus = ticketStatusFilter === 'all' || t.status === ticketStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="py-12 bg-slate-950 min-h-screen text-gray-200 font-sans">
      <div className="max-w-6xl mx-auto px-4">
        {/* Banner */}
        <div className="bg-gradient-to-r from-purple-900/40 via-fuchsia-950/20 to-black p-6 rounded-2xl border border-purple-500/20 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-fuchsia-500/5 blur-3xl pointer-events-none" />
          <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white flex items-center gap-2">
            <Settings className="w-7 h-7 text-purple-400 rotate-90" />
            <span>CyberLabs Central Operations <span className="text-purple-400">Console</span></span>
          </h1>
          <p className="mt-1 text-xs text-gray-400 font-mono">
            System Overseer Account: {currentUser.email} | Security Level: root_admin_privileged
          </p>
        </div>

        {/* Analytics Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Gross Platform Audits</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">₹{totalRevenue.toLocaleString()}</span>
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-[10px] text-gray-600 mt-1 font-mono">Net transactions fully cleared</p>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Active Core Subscriptions</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">{totalOrdersCount}</span>
              <Layers className="w-5 h-5 text-purple-400" />
            </div>
            <p className="text-[10px] text-gray-600 mt-1 font-mono">
              Queue state: {pendingCount} Pending / {recoveringCount} Recovering
            </p>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Registered Users</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">{totalUsers}</span>
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-[10px] text-gray-600 mt-1 font-mono">Simulated account registries</p>
          </div>

          <div className="bg-black/30 border border-purple-500/10 rounded-xl p-4 glass-card">
            <p className="text-xs font-mono text-gray-500 uppercase">Campaign Redemption Conversion</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-white font-display">
                {coupons.length}
              </span>
              <Tag className="w-5 h-5 text-pink-400" />
            </div>
            <p className="text-[10px] text-gray-600 mt-1 font-mono">Operational campaign rules</p>
          </div>
        </div>

        {/* Visual Analytics Segment - SVG Bar Graph */}
        <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-white text-base flex items-center gap-1.5 font-display">
              <TrendingUp className="w-4.5 h-4.5 text-purple-400" />
              <span>Real-time Order Distribution Analytics</span>
            </h3>
            <span className="text-[10px] font-mono text-gray-500 bg-purple-950/20 px-2 py-0.5 rounded border border-purple-900/30">
              Live Feed
            </span>
          </div>

          <div className="space-y-4">
            {/* Status breakdown metrics bar charts */}
            {[
              { label: 'Pending Assessment', count: pendingCount, color: 'bg-amber-500' },
              { label: 'Active Handshake/Processing', count: processingCount, color: 'bg-blue-500' },
              { label: 'Security Escalations (Recovering)', count: recoveringCount, color: 'bg-purple-500' },
              { label: 'Cleared Accounts (Secured)', count: securedCount, color: 'bg-emerald-500' },
              { label: 'Closed/Failed Teams', count: failedCount, color: 'bg-red-500' }
            ].map((bar, idx) => {
              const percentage = totalOrdersCount > 0 ? (bar.count / totalOrdersCount) * 100 : 0;
              return (
                <div key={idx} className="space-y-1.5 font-sans">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">{bar.label}</span>
                    <span className="font-mono text-white font-semibold">
                      {bar.count} order{bar.count !== 1 ? 's' : ''} ({Math.round(percentage)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded bg-gray-900 overflow-hidden">
                    <div 
                      className={`${bar.color} h-full transition-all duration-500`} 
                      style={{ width: `${percentage || 2}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Panel Splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Order State Manager (LEFT) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel">
              <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-1.5">
                <ListFilter className="w-5 h-5 text-purple-400" />
                <span>Security Dispatch / Timeline Escalation</span>
              </h3>

              <form onSubmit={handleUpdateStatusSubmit} className="space-y-4 mb-6 p-4 rounded-xl bg-purple-950/10 border border-purple-500/15">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1.5 text-xs font-mono text-purple-400">SELECT ORDER ID</label>
                    <select
                      value={selectedOrderId}
                      onChange={(e) => {
                        setSelectedOrderId(e.target.value);
                        const ord = orders.find(o => o.id === e.target.value);
                        if (ord) setNewStatus(ord.status);
                      }}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-purple-500/20 bg-slate-900 text-white"
                      id="select-admin-order"
                    >
                      <option value="">-- Choose Account Order --</option>
                      {orders.map(o => (
                        <option key={o.id} value={o.id}>
                          {o.id.toUpperCase()} - @{o.username} ({o.status.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block mb-1.5 text-xs font-mono text-purple-400">ASSIGN NEW STATUS</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-purple-500/20 bg-slate-900 text-white"
                      id="select-admin-status"
                    >
                      <option value="pending">PENDING (Queue)</option>
                      <option value="processing">PROCESSING (Handshake)</option>
                      <option value="recovering">RECOVERING (Appeal Escalation)</option>
                      <option value="secured">SECURED (Full Restore)</option>
                      <option value="failed">FAILED (Appeal Negated)</option>
                      <option value="refunded">REFUNDED (100% Return)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5 text-xs font-mono text-purple-400">STATUS HISTORY NOTE / COMMENT</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lodge secondary meta legal dispute. Target server response accepted."
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-purple-500/20 bg-black/40 text-white glow-border-input"
                    id="input-admin-status-note"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold font-display transition-colors"
                >
                  Append Cryptographic Event Entry
                </button>
              </form>

              {/* Master Orders Table Grid */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-purple-500/10 text-gray-500 uppercase tracking-widest text-[9px] font-mono">
                      <th className="py-3 px-2">Order Target</th>
                      <th className="py-3 px-2">Client Email</th>
                      <th className="py-3 px-2">Follower Scale</th>
                      <th className="py-3 px-2 text-right">Collected Value</th>
                      <th className="py-3 px-2 text-center">Security Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/5">
                    {orders.map((ord) => (
                      <tr 
                        key={ord.id} 
                        onClick={() => {
                          setSelectedOrderId(ord.id);
                          setNewStatus(ord.status);
                        }}
                        className={`hover:bg-purple-950/20 transition-colors cursor-pointer ${
                          selectedOrderId === ord.id ? 'bg-purple-950/25' : ''
                        }`}
                      >
                        <td className="py-3 px-2">
                          <span className="font-mono text-purple-400 select-all block">#{ord.id.toUpperCase()}</span>
                          <span className="font-semibold text-white block">@{ord.username}</span>
                        </td>
                        <td className="py-3 px-2 text-gray-400 font-mono select-all">
                          {ord.userEmail}
                        </td>
                        <td className="py-3 px-2 text-gray-400 font-mono">
                          {ord.followersCount.toLocaleString()}
                        </td>
                        <td className="py-3 px-2 text-right font-semibold text-white font-mono">
                          ₹{ord.finalPrice.toLocaleString()}
                        </td>
                        <td className="py-3 px-2 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase ${
                            ord.status === 'secured' ? 'bg-emerald-950 text-emerald-400' :
                            ord.status === 'recovering' ? 'bg-purple-950 text-purple-400 animate-pulse' :
                            ['failed', 'refunded'].includes(ord.status) ? 'bg-red-950 text-red-400' :
                            'bg-amber-955 text-amber-400'
                          }`}>
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Security Support Tickets Admin Console */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel mt-6" id="threat-resolution-center">
              <h3 className="text-lg font-bold font-display text-white mb-2 flex items-center gap-1.5">
                <Shield className="w-5 h-5 text-purple-400" />
                <span>Threat Resolution Center (Support Tickets)</span>
              </h3>
              <p className="text-xs text-gray-400 mb-4 font-sans">
                Review and dispatch replies, inspect secure credentials, and coordinate active countermeasures.
              </p>

              {/* Performance metric dashboard widget bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 bg-purple-950/10 p-4 rounded-xl border border-purple-500/10 hover:border-purple-500/20 text-xs transition-colors">
                <div className="space-y-0.5">
                  <span className="text-gray-500 uppercase font-mono block text-[9px] tracking-wider font-bold">Resolution SLA Rate</span>
                  <span className="text-base font-bold text-emerald-400 block">{resolutionPercent}% resolved</span>
                  <span className="text-[10px] text-gray-400 block leading-tight">({resolvedTicketsCount} of {totalTickets} cases closed)</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-gray-500 uppercase font-mono block text-[9px] tracking-wider font-bold">AVG Response Velocity</span>
                  <span className="text-base font-bold text-purple-300 block">2.1 Hours</span>
                  <span className="text-[10px] text-gray-400 block leading-tight">({activeTicketsCount} active threats queued)</span>
                </div>
                <div className="flex flex-col justify-center items-stretch sm:items-end">
                  <button
                    onClick={() => {
                      const report = {
                        reportTitle: "CYBERLABS INCIDENT SUPPORT PERFORMANCE REPORT",
                        timestamp: new Date().toISOString(),
                        exportedBy: currentUser?.email || 'System Root',
                        metricsSummary: {
                          totalSupportTickets: totalTickets,
                          activeUnresolvedCases: activeTicketsCount,
                          clearedResolvedCases: resolvedTicketsCount,
                          resolutionRate: `${resolutionPercent}%`,
                          estimatedResponseSLA: "2.1 Hours",
                          securityComplianceState: "EXCELLENT",
                        },
                        incidentEntries: tickets.map(t => ({
                          id: t.id,
                          email: t.userEmail,
                          platform: t.platform,
                          subject: t.subject,
                          status: t.status,
                          created_at: t.createdAt,
                          is_resolved: t.status === 'resolved' ? 'TRUE' : 'FALSE',
                        }))
                      };

                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
                      const downloadAnchor = document.createElement('a');
                      downloadAnchor.setAttribute("href", dataStr);
                      downloadAnchor.setAttribute("download", `cyberlabs_support_metrics_${new Date().toISOString().slice(0, 10)}.json`);
                      document.body.appendChild(downloadAnchor);
                      downloadAnchor.click();
                      downloadAnchor.remove();
                      addNotification('Incident compliance & resolution metrics exported successfully!', 'success');
                    }}
                    className="px-3.5 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:opacity-90 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer text-[10.5px] font-mono tracking-wider border border-purple-500/20"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>EXPORT METRICS REPORT</span>
                  </button>
                </div>
              </div>

              {/* Subtab selector section */}
              <div className="flex border-b border-purple-500/10 mb-4 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSupportSubTab('tickets');
                    setSelectedTicketId('');
                  }}
                  className={`pb-2 px-4 font-bold border-b-2 transition-all cursor-pointer ${
                    activeSupportSubTab === 'tickets' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Incident Response Queue ({filteredTickets.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSupportSubTab('compliance_logs');
                    setSelectedTicketId('');
                  }}
                  className={`pb-2 px-4 font-bold border-b-2 transition-all cursor-pointer ${
                    activeSupportSubTab === 'compliance_logs' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Compliance Audit Logs ({auditLogs.length})
                </button>
              </div>

              {/* Search and Filters bar */}
              {activeSupportSubTab === 'tickets' && (
                <div className="flex flex-col sm:flex-row gap-2 mb-5">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Search tickets by ID, email list, or incident details..."
                      value={ticketSearch}
                      onChange={(e) => setTicketSearch(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-purple-500/20 bg-black/50 text-gray-100 placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                    />
                  </div>
                  <select
                    value={ticketStatusFilter}
                    onChange={(e) => setTicketStatusFilter(e.target.value as any)}
                    className="px-3 py-2 rounded-lg border border-purple-500/20 bg-slate-900 text-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer"
                  >
                    <option value="all">Filters: All Cases</option>
                    <option value="open">Open / Unresolved</option>
                    <option value="processing">Processing / Escalated</option>
                    <option value="resolved">Resolved / Cleared</option>
                  </select>
                </div>
              )}

              {(() => {
                const activeTicket = tickets.find(t => t.id === selectedTicketId);
                if (!activeTicket) return null;

                return (
                  <div className="mb-6 p-4 rounded-xl bg-purple-950/10 border border-purple-500/20 space-y-4" id="ticket-workspace">
                    <div className="flex justify-between items-start flex-wrap gap-2 pb-3 border-b border-purple-500/10">
                      <div>
                        <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-950/50 px-2 py-0.5 rounded border border-purple-500/10">
                          DIAGNOSTIC TASK: #{activeTicket.id.toUpperCase()}
                        </span>
                        <h4 className="text-sm font-bold text-white mt-1">{activeTicket.subject}</h4>
                        <p className="text-[10.5px] text-gray-400 mt-0.5 font-mono">Submitted by: {activeTicket.userEmail}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          activeTicket.status === 'resolved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' :
                          activeTicket.status === 'processing' ? 'bg-blue-950 text-blue-400 border border-blue-500/20 animate-pulse' :
                          'bg-amber-950 text-amber-400 border border-amber-500/20'
                        }`}>
                          {activeTicket.status}
                        </span>
                        <span className="text-[9px] text-gray-500 font-mono">
                          {new Date(activeTicket.createdAt).toLocaleDateString()} {new Date(activeTicket.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Lifecycle Status Handler */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/30 p-3 rounded-lg border border-purple-500/5">
                      <div>
                        <label className="block mb-1 text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                          Set Telemetry Status
                        </label>
                        <div className="flex gap-1">
                          {(['open', 'processing', 'resolved'] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => {
                                updateTicketStatus(activeTicket.id, st);
                              }}
                              className={`flex-1 py-1 px-2 rounded text-[10px] font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer border ${
                                activeTicket.status === st
                                  ? st === 'resolved' ? 'bg-emerald-950 text-emerald-400 border-emerald-500' :
                                    st === 'processing' ? 'bg-blue-950 text-blue-400 border-blue-500 animate-pulse' :
                                    'bg-amber-950 text-amber-400 border-amber-500'
                                  : 'bg-black/40 hover:bg-black text-gray-500 border-purple-500/5'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block mb-1 text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                          Client Channel Asset type
                        </label>
                        <span className="text-[11px] font-sans font-bold text-gray-300 block py-1">
                          Platform target: <span className="text-purple-300 capitalize">{activeTicket.platform}</span>
                        </span>
                      </div>
                    </div>

                    {/* Incident message report */}
                    <div className="bg-black/40 p-3 rounded-lg border border-purple-500/5">
                      <span className="text-[9px] font-mono text-purple-400/80 uppercase block tracking-wider mb-1">
                        INITIAL FIELD REPORT DESCRIPTION:
                      </span>
                      <p className="text-xs text-gray-300 leading-relaxed italic">"{activeTicket.message}"</p>
                    </div>

                    {/* Verification specimen attachments viewer */}
                    <div className="bg-black/40 p-3 rounded-lg border border-purple-500/5">
                      <span className="text-[9px] font-mono text-purple-400/80 uppercase block tracking-wider mb-2 flex items-center justify-between">
                        <span>CLIENT UPLOADED PROOF FILES ({activeTicket.attachments?.length || 0})</span>
                        <span className="text-[8px] text-gray-500 normal-case font-sans">Click to inspect</span>
                      </span>

                      {!activeTicket.attachments || activeTicket.attachments.length === 0 ? (
                        <p className="text-[10px] text-gray-500 font-sans italic">
                          No identity credentials or file payloads attached to this incident.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                          {activeTicket.attachments.map((file, idx) => (
                            <div 
                              key={idx}
                              onClick={() => setZoomedAttachmentUrl(file.dataUrl)}
                              className="group p-2 rounded bg-purple-950/15 hover:bg-purple-950/30 border border-purple-500/10 hover:border-purple-500/30 flex items-center gap-2 cursor-pointer transition-all overflow-hidden"
                            >
                              {file.dataUrl && file.type.startsWith('image/') ? (
                                <div className="w-10 h-10 rounded overflow-hidden border border-purple-500/20 bg-black shrink-0 relative">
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
                                <div className="w-10 h-10 rounded bg-purple-950 flex items-center justify-center shrink-0">
                                  <FileText className="w-5 h-5 text-purple-400" />
                                </div>
                              )}
                              <div className="truncate flex-1 font-sans">
                                <p className="font-bold text-xs text-gray-200 truncate group-hover:text-purple-300 transition-colors">{file.name}</p>
                                <p className="text-[9px] text-gray-500 font-mono mt-0.5">{file.size} • {file.type.split('/')[1]?.toUpperCase() || 'FILE'}</p>
                              </div>
                              <Eye className="w-4 h-4 text-gray-500 group-hover:text-purple-400 shrink-0 mr-1" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Dynamic Secure Thread comments dialogue logs */}
                    <div className="bg-black/30 p-3 rounded-lg border border-purple-500/5 space-y-2">
                      <span className="text-[9px] font-mono text-purple-400/80 uppercase block tracking-wider">
                        SECURE LOGICAL DIALOGUE HISTORY
                      </span>

                      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                        {(!activeTicket.comments || activeTicket.comments.length === 0) && (
                          <div className="p-2 bg-purple-950/5 border border-purple-500/5 rounded text-[10.5px]">
                            <p className="font-bold text-gray-400">🛡️ Telegram System Dispatcher</p>
                            <p className="text-gray-500 leading-relaxed font-sans">Diagnostic chat session initialized. Client and Admin can dispatch direct replies to coordinate recovery counter-measures.</p>
                          </div>
                        )}

                        {activeTicket.comments && activeTicket.comments.map((comment) => {
                          const isAdmin = comment.senderRole === 'admin';
                          return (
                            <div 
                              key={comment.id}
                              className={`p-2.5 rounded-lg border text-[10.5px] leading-relaxed ${
                                isAdmin 
                                  ? 'bg-purple-950/25 border-purple-500/25 text-purple-200 mr-4' 
                                  : 'bg-black/40 border-purple-500/10 text-gray-300 ml-4'
                              }`}
                            >
                              <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 mb-1">
                                <span className={isAdmin ? 'text-purple-300 font-bold' : 'text-gray-400 font-bold'}>
                                  {isAdmin ? '🛡️ METASHIELD ANALYST' : `@${comment.senderName}`}
                                </span>
                                <span>
                                  {new Date(comment.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                              </div>
                              <p className="font-sans text-gray-200">{comment.message}</p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Add comment to thread form */}
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!adminCommentText.trim()) return;
                          addTicketComment(activeTicket.id, adminCommentText, 'admin');
                          setAdminCommentText('');
                          addNotification('Direct thread comment dispatched!', 'success');
                        }}
                        className="flex gap-1.5 pt-1"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Type response back to direct user thread..."
                          value={adminCommentText}
                          onChange={(e) => setAdminCommentText(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-purple-500/20 bg-black/60 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-purple-500 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>

                    {/* Official closing / Resolution Response Area */}
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!adminReplyText.trim()) {
                          addNotification('Enter official explanation statement.', 'error');
                          return;
                        }
                        updateTicketReply(activeTicket.id, adminReplyText);
                        setAdminReplyText('');
                        addNotification('Official security dispatch resolution recorded.', 'success');
                      }}
                      className="space-y-2 bg-purple-950/5 p-3 rounded-lg border border-purple-500/10"
                    >
                      <div>
                        <label className="block mb-1 text-[9px] font-mono text-purple-400 uppercase tracking-widest">
                          Official Resolution Summary & Closing Response
                        </label>
                        <p className="text-[10px] text-gray-500 font-sans mb-2">
                          Provides a direct summary badge solution to display as verified final response to the customer.
                        </p>
                        <textarea
                          rows={2}
                          required
                          placeholder="State resolution actions: backup codes bypassed, appeal submitted on Instagram API endpoint, or security clear assigned..."
                          value={adminReplyText}
                          onChange={(e) => setAdminReplyText(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-purple-500/20 bg-black/50 text-white placeholder-gray-600 resize-none focus:ring-1 focus:ring-purple-500 focus:outline-none"
                        />
                      </div>

                      <div className="flex justify-between items-center gap-4 flex-wrap">
                        <button
                          type="button"
                          onClick={() => setSelectedTicketId('')}
                          className="text-xs text-gray-400 hover:text-white underline font-mono tracking-wider cursor-pointer"
                        >
                          Cancel Workspace Focus
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 text-white rounded-lg text-xs font-semibold font-display transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Resolve Ticket</span>
                        </button>
                      </div>
                    </form>
                  </div>
                );
              })()}

              {/* Master Tickets List inside Admin */}
              <div className="space-y-2.5">
                {activeSupportSubTab === 'tickets' ? (
                  <>
                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1 font-bold">
                      Filtered Incident Telemetry List ({filteredTickets.length} of {tickets.length})
                    </span>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1 text-xs">
                      {filteredTickets.length === 0 ? (
                        <p className="text-gray-500 text-center py-6 text-xs font-sans">No support tickets match the current search filters.</p>
                      ) : (
                        filteredTickets.map((t) => {
                          const isFocused = selectedTicketId === t.id;
                          return (
                            <div 
                              key={t.id} 
                              onClick={() => {
                                setSelectedTicketId(t.id);
                                setAdminReplyText(t.reply || '');
                                setAdminCommentText('');
                              }}
                              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                isFocused 
                                  ? 'bg-purple-950/20 border-purple-500 ring-1 ring-purple-500/5' 
                                  : 'bg-black/20 border-purple-500/5 hover:border-purple-500/15'
                              }`}
                            >
                              <div className="flex justify-between items-start gap-3 mb-2 text-xs">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-mono text-[10.5px] text-purple-400 font-bold bg-purple-950/50 px-1.5 py-0.5 rounded">#{t.id.toUpperCase()}</span>
                                  <span className="text-[10px] text-gray-500 font-mono">({t.userEmail})</span>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 ${
                                  t.status === 'resolved' ? 'bg-emerald-950 text-emerald-400' :
                                  t.status === 'processing' ? 'bg-blue-950 text-blue-400 animate-pulse' :
                                  'bg-amber-950 text-amber-400'
                                }`}>
                                  {t.status}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 mb-1.5 text-[10px]">
                                <span className="uppercase font-mono text-purple-300 font-bold bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/10">Type: {t.platform.toUpperCase()}</span>
                                {t.attachments && t.attachments.length > 0 && (
                                  <span className="text-emerald-400 font-mono font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/10 flex items-center gap-1">
                                    <FileText className="w-3 h-3" />
                                    <span>{t.attachments.length} Proofs</span>
                                  </span>
                                )}
                              </div>

                              <p className="text-xs font-bold text-gray-200 font-sans mb-1">{t.subject}</p>
                              <p className="text-[11px] text-gray-400 leading-relaxed bg-black/40 p-2.5 rounded italic">"{t.message}"</p>

                              {t.reply && (
                                <div className="mt-3 p-2.5 bg-emerald-950/10 border-l border-emerald-500 text-emerald-300 rounded text-[11px] leading-relaxed font-sans">
                                  <strong className="text-emerald-200 font-sans">Official Dispatch Action:</strong> {t.reply}
                                </div>
                              )}

                              <div className="flex justify-end pt-1 mt-1 text-[10px] text-purple-400 hover:text-purple-300 font-mono uppercase tracking-wider">
                                <span>{isFocused ? '▸ Currently Inspecting' : '▸ Open Security Workspace'}</span>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1 font-bold">
                      Internal Security Audit Log History ({auditLogs.length} Actions)
                    </span>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1 text-xs">
                      {auditLogs.length === 0 ? (
                        <p className="text-gray-500 text-center py-6 text-xs font-sans">No administrative actions logged on the compliance terminal.</p>
                      ) : (
                        auditLogs.map((log) => (
                          <div key={log.id} className="p-3 bg-black/30 border border-purple-500/10 hover:border-purple-500/20 transition-all rounded-xl text-xs flex justify-between items-start gap-4">
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[9px] text-purple-400 font-bold bg-purple-950/40 px-1.5 py-0.5 rounded border border-purple-500/10">#{log.id.toUpperCase()}</span>
                                <span className="font-mono text-[9px] text-gray-500">Ticket: #{log.ticketId.substring(0, 10).toUpperCase()}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider ${
                                  log.action === 'status_changed' ? 'bg-amber-950 text-amber-400 border border-amber-500/10' :
                                  log.action === 'reply_dispatched' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' :
                                  'bg-blue-950 text-blue-400 border border-blue-500/10'
                                }`}>
                                  {log.action.replace('_', ' ')}
                                </span>
                              </div>
                              <p className="text-gray-200 font-sans text-xs pt-1 leading-relaxed">
                                <span className="text-purple-400 font-mono text-[10px] select-none">Action:</span> {log.details}
                              </p>
                              <p className="text-gray-400 font-sans text-[10.5px]">
                                <span className="text-gray-600 font-mono text-[10px] select-none">Incident:</span> "{log.ticketSubject}"
                              </p>
                            </div>
                            <div className="text-right text-[9px] font-mono text-gray-500 space-y-1 shrink-0">
                              <div className="font-bold text-purple-400">{log.operator}</div>
                              <div>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                              <div className="text-[8px] text-gray-600 font-normal">{new Date(log.timestamp).toLocaleDateString()}</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Pricing Configs & Campaign Rule Creators (RIGHT) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Dynamic Coupon Creator */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel">
              <h3 className="text-base font-bold font-display text-white mb-4 flex items-center gap-1.5">
                <Tag className="w-5 h-5 text-purple-400" />
                <span>Coupon Campaign Manager</span>
              </h3>

              <form onSubmit={handleAddCouponSubmit} className="space-y-3 font-sans">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-mono text-purple-400">PROMO CODE</label>
                    <button
                      type="button"
                      onClick={triggerRandomCodeGeneration}
                      className="text-[10px] font-mono hover:text-purple-300 text-purple-400 underline"
                    >
                      Generate CYP-
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. CYP-NEW88"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-500/20 bg-slate-900 text-white font-mono text-xs"
                    id="input-admin-coupon"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-purple-400">DISCOUNT PERCENTAGE</label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={newCouponDiscount}
                    onChange={(e) => setNewCouponDiscount(parseInt(e.target.value, 10))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="text-right text-xs font-mono font-bold text-white">
                    {newCouponDiscount}% OFF
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-purple-400">DESCRIPTION</label>
                  <input
                    type="text"
                    placeholder="e.g. Creator Campaign promo discount"
                    value={newCouponDesc}
                    onChange={(e) => setNewCouponDesc(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-500/20 bg-slate-900 text-white text-xs"
                    id="input-admin-coupon-desc"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold font-display"
                >
                  Inject Coupon Campaign
                </button>
              </form>

              {/* Active list */}
              <div className="mt-6 pt-4 border-t border-purple-500/10 space-y-2">
                <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">Active Campaigns</span>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {coupons.map((cop) => (
                    <div key={cop.code} className="flex justify-between items-center text-xs p-2 bg-slate-900/60 rounded border border-purple-950/20">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-white bg-black/40 px-1 py-0.5 rounded border border-purple-500/10">{cop.code}</span>
                        <span className="text-emerald-400 ml-1.5 font-bold font-mono text-[10px]">{cop.discountPercent}%</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleCouponStatus(cop.code)}
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                            cop.isActive 
                              ? 'text-emerald-400 bg-emerald-950/20 border-emerald-500/10' 
                              : 'text-gray-400 bg-gray-950/40 border-gray-800/10'
                          }`}
                        >
                          {cop.isActive ? 'Active' : 'Muted'}
                        </button>
                        {cop.isCustom && (
                          <button
                            onClick={() => deleteCoupon(cop.code)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Override Matrices */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel font-sans text-xs">
              <h3 className="font-bold text-white text-base mb-3 flex items-center gap-1.5 font-display">
                <Settings className="w-4.5 h-4.5 text-purple-400" />
                <span>Base Pricing Override Matrix</span>
              </h3>

              <form onSubmit={handlePriceUpdate} className="space-y-3">
                <div>
                  <label className="block mb-1 text-[10px] font-mono text-purple-400">PLAN SELECTION</label>
                  <select
                    value={editPricePlan}
                    onChange={(e) => {
                      setEditPricePlan(e.target.value as PlanType);
                      const rule = pricingRules.find(r => r.type === e.target.value);
                      if (rule) setEditPriceValue(String(rule.price));
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-500/20 bg-slate-900 text-white"
                  >
                    <option value="basic">Basic Recovery (0 - 5K)</option>
                    <option value="starter">Starter Recovery (5K - 20K)</option>
                    <option value="premium">Premium Recovery (20K - 50K)</option>
                    <option value="pro">Pro Recovery (50K - 100K)</option>
                    <option value="enterprise">Enterprise Shield (100K+)</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-[10px] font-mono text-purple-400">NEW FLAT PRICE (₹ OR 'CUSTOM')</label>
                  <input
                    type="text"
                    required
                    value={editPriceValue}
                    onChange={(e) => setEditPriceValue(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-500/20 bg-slate-900 text-white font-mono text-xs"
                    id="input-admin-price"
                  />
                  <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                    Type a numeric value like 499 or word Custom for influencer categories.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-90 text-white rounded-lg font-semibold font-display"
                >
                  Apply Pricing Modification
                </button>
              </form>
            </div>

            {/* Platform Accounts Database lists */}
            <div className="bg-black/40 border border-purple-500/10 rounded-2xl p-6 glass-panel font-sans text-xs">
              <h3 className="font-bold text-white text-base mb-3 flex items-center gap-1.5 font-display">
                <Users className="w-4.5 h-4.5 text-purple-400" />
                <span>Authorized Cardholders Database</span>
              </h3>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {users.map((usr) => (
                  <div key={usr.id} className="p-2 rounded bg-black/30 border border-purple-950/25 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white block">@{usr.name}</span>
                      <span className="text-[10px] text-gray-500 font-mono block select-all">{usr.email}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono uppercase ${
                      usr.role === 'admin' ? 'bg-red-950 text-red-400' : 'bg-purple-950 text-purple-400'
                    }`}>
                      {usr.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Lightbox Modal */}
      {zoomedAttachmentUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-purple-500/20 bg-black flex flex-col">
            <button 
              onClick={() => setZoomedAttachmentUrl(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white/80 hover:text-white transition-colors cursor-pointer z-10"
              title="Close image"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex-1 overflow-auto p-6 flex justify-center items-center">
              <img 
                src={zoomedAttachmentUrl} 
                alt="Verification Proof Payload Zoomed" 
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-purple-950/20 border-t border-purple-500/10 px-6 py-4 flex justify-between items-center text-xs">
              <span className="font-mono text-purple-300">SECURE LOGICAL VERIFICATION SPECIMEN</span>
              <a 
                href={zoomedAttachmentUrl} 
                download={`verification_proof_${selectedTicketId}.png`}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer animate-pulse"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save to Disk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
