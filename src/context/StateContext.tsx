/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Order, Coupon, OrderStatus, PlanType, StatusHistoryEntry, PlatformType, SupportTicket, TicketComment, TicketAttachment, AuditLogEntry } from '../types';
import { DEFAULT_COUPONS, HOURLY_PRICE_BRACKETS, extractInstagramUsername, getPriceBracketDetails } from '../utils';

interface StateContextProps {
  currentUser: User | null;
  users: User[];
  orders: Order[];
  coupons: Coupon[];
  pricingRules: { type: PlanType; price: number | 'Custom' }[];
  isOtpMode: boolean;
  otpEmail: string;
  loginError: string | null;
  notifications: { id: string; message: string; type: 'success' | 'info' | 'error'; timestamp: string }[];
  addNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
  clearNotifications: () => void;
  sendOTP: (email: string) => boolean;
  verifyOTP: (otpCode: string) => boolean;
  loginWithGoogle: (email: string, name: string) => void;
  registerUser: (name: string, email: string, phone: string, password?: string) => boolean;
  loginUser: (email: string, password?: string) => boolean;
  forgotPassword: (email: string) => boolean;
  logout: () => void;
  createOrder: (instagramUrl: string, followers: number, planType: PlanType, couponCode?: string, platform?: PlatformType) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  addCoupon: (code: string, discount: number, description: string) => boolean;
  toggleCouponStatus: (code: string) => void;
  deleteCoupon: (code: string) => void;
  updatePricingRule: (type: PlanType, newPrice: number | 'Custom') => void;
  contactSupport: (name: string, email: string, message: string) => void;
  tickets: SupportTicket[];
  addTicket: (subject: string, message: string, platform: PlatformType) => boolean;
  updateTicketReply: (ticketId: string, reply: string) => void;
  updateTicketStatus: (ticketId: string, status: 'open' | 'processing' | 'resolved') => void;
  addTicketComment: (ticketId: string, message: string, senderRole: 'user' | 'admin') => void;
  addTicketAttachmentToTicket: (ticketId: string, attachment: TicketAttachment) => void;
  updateProfileSettings: (name: string, phone: string) => boolean;
  auditLogs: AuditLogEntry[];
  addAuditLogEntry: (ticketId: string, ticketSubject: string, action: 'status_changed' | 'reply_dispatched' | 'comment_added', details: string) => void;
}

const StateContext = createContext<StateContextProps | undefined>(undefined);

const STORAGE_KEYS = {
  CURRENT_USER: 'cyberlabs_current_user',
  USERS: 'cyberlabs_users',
  ORDERS: 'cyberlabs_orders',
  COUPONS: 'cyberlabs_coupons',
  PRICING: 'cyberlabs_pricing_rules',
  TICKETS: 'cyberlabs_support_tickets',
  AUDIT_LOGS: 'cyberlabs_audit_logs',
};

// Seed administrative user
const DEFAULT_ADMIN: User = {
  id: 'admin_1',
  email: 'admin@cyb.com',
  name: 'CyberLabs Admin',
  role: 'admin',
  password: 'admin@cyb#2255',
  phone: '+91 99999 88888',
  createdAt: new Date().toISOString(),
};

const ALT_ADMIN: User = {
  id: 'admin_2',
  email: 'muhammadbadsha12378@gmail.com',
  name: 'Muhammad Badsha (Admin)',
  role: 'admin',
  password: 'admin@cyb#2255',
  phone: '+91 99999 77777',
  createdAt: new Date().toISOString(),
};

const DEFAULT_USERS: User[] = [
  DEFAULT_ADMIN,
  ALT_ADMIN,
  {
    id: 'user_2',
    email: 'client@cyberlabs.security',
    name: 'Suresh Kumar',
    role: 'user',
    password: 'password123',
    phone: '+91 98765 43210',
    createdAt: new Date().toISOString(),
  }
];

// Seed some initial orders for dashboard representation
const DEFAULT_ORDERS = (users: User[]): Order[] => {
  const user = users.find(u => u.role === 'user') || DEFAULT_ADMIN;
  return [
    {
      id: 'order_h1k9v4',
      userId: user.id,
      userEmail: user.email,
      instagramUrl: 'https://instagram.com/travel_india_vibes',
      username: 'travel_india_vibes',
      followersCount: 12000,
      planType: 'starter',
      basePrice: 999,
      discountAmount: 150,
      finalPrice: 849,
      couponApplied: 'CYPVIP',
      status: 'recovering',
      paymentStatus: 'paid',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
      statusHistory: [
        { status: 'pending', note: 'Account assessment submitted. Ticket queued.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
        { status: 'processing', note: 'Payment validated. Commencing recovery vectors.', timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() },
        { status: 'recovering', note: 'Instagram security appeal lodged. Awaiting API server acknowledgment.', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
      ],
      notes: 'Standard shadow appeal.',
    },
    {
      id: 'order_p8n1z3',
      userId: user.id,
      userEmail: user.email,
      instagramUrl: 'https://instagram.com/p_sharma',
      username: 'p_sharma',
      followersCount: 4200,
      planType: 'basic',
      basePrice: 499,
      discountAmount: 50,
      finalPrice: 449,
      couponApplied: 'CYPWELCOME',
      status: 'secured',
      paymentStatus: 'paid',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      statusHistory: [
        { status: 'pending', note: 'Recovery order initialized.', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
        { status: 'processing', note: 'Security handshake established.', timestamp: new Date(Date.now() - 4.5 * 24 * 60 * 60 * 1000).toISOString() },
        { status: 'secured', note: 'Account fully restored and secure rules guidelines forwarded.', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
      ],
      notes: 'Successful verification bypass.',
    }
  ];
};

// Seed some initial support tickets
const DEFAULT_TICKETS = (users: User[]): SupportTicket[] => {
  const user = users.find(u => u.role === 'user') || DEFAULT_ADMIN;
  return [
    {
      id: 'ticket_saf92a',
      userId: user.id,
      userEmail: user.email,
      platform: 'instagram',
      subject: 'Verification loop assistance',
      message: 'I received the automated code from Instagram but submitting it shows a secure session timeout error. Please adjust the restoration vector.',
      status: 'processing',
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'ticket_rks839',
      userId: user.id,
      userEmail: user.email,
      platform: 'facebook',
      subject: 'Ad account recovery request',
      message: 'My personal Facebook profile was disabled, which also disabled my business ad accounts containing Indian Rupee ad credit. Can we recover both?',
      status: 'resolved',
      reply: 'Yes, absolutely. Our specialized recovery teams have authorized direct appeal paths for linked Facebook Personal & Business Ad Managers. We have flagged this sector on your profile.',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];
};

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Authentication & Users State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (saved) return JSON.parse(saved);
    const initial = DEFAULT_ORDERS(DEFAULT_USERS);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(initial));
    return initial;
  });

  // Coupon Rules
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COUPONS);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    return DEFAULT_COUPONS;
  });

  // Pricing Rule Set (Admins can override base plan prices here)
  const [pricingRules, setPricingRules] = useState<{ type: PlanType; price: number | 'Custom' }[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRICING);
    if (saved) return JSON.parse(saved);
    const rules = HOURLY_PRICE_BRACKETS.map(b => ({
      type: b.recommendedPlan,
      price: b.price
    }));
    localStorage.setItem(STORAGE_KEYS.PRICING, JSON.stringify(rules));
    return rules;
  });

  // Support Tickets State
  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TICKETS);
    if (saved) return JSON.parse(saved);
    const initial = DEFAULT_TICKETS(DEFAULT_USERS);
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(initial));
    return initial;
  });

  // Administrative Audit Logs state
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    if (saved) return JSON.parse(saved);
    // Initialize with some default administrative audit history
    const initial: AuditLogEntry[] = [
      {
        id: 'log_01',
        ticketId: 'ticket_saf92a',
        ticketSubject: 'Authentication failure on account log',
        action: 'status_changed',
        operator: 'admin@cyb.com',
        details: 'Initial assessment: Status updated from OPEN to PROCESSING',
        timestamp: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
      },
      {
        id: 'log_02',
        ticketId: 'ticket_saf92a',
        ticketSubject: 'Authentication failure on account log',
        action: 'comment_added',
        operator: 'admin@cyb.com',
        details: 'Direct message posted: "Standard shadow appeal payload successfully dispatched to Meta servers."',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      }
    ];
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(initial));
    return initial;
  });

  const addAuditLogEntry = (
    ticketId: string,
    ticketSubject: string,
    action: 'status_changed' | 'reply_dispatched' | 'comment_added',
    details: string
  ) => {
    const newLog: AuditLogEntry = {
      id: 'log_' + Math.random().toString(36).substring(2, 9),
      ticketId,
      ticketSubject,
      action,
      operator: currentUser?.email || 'admin@cyb.com',
      details,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => {
      const updated = [newLog, ...prev];
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(updated));
      return updated;
    });
  };

  // OTP Login Handling
  const [isOtpMode, setIsOtpMode] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Notifications state
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error'; timestamp: string }[]>([]);

  // LocalStorage Sync effects
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRICING, JSON.stringify(pricingRules));
  }, [pricingRules]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Alert helpers
  const addNotification = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const newItem = {
      id: Math.random().toString(36).substring(7),
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    };
    setNotifications(prev => [newItem, ...prev].slice(0, 5)); // Keep last 5 notifications
  };

  const clearNotifications = () => setNotifications([]);

  // Auth Operations
  const sendOTP = (email: string): boolean => {
    const cleanMail = email.trim().toLowerCase();
    if (!cleanMail || !cleanMail.includes('@')) {
      setLoginError('Please enter a valid email address.');
      return false;
    }

    setOtpEmail(cleanMail);
    
    // Generate simulated 6-digit OTP
    const digitOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(digitOtp);
    setIsOtpMode(true);
    setLoginError(null);

    // Prompt user in local log / dialogue
    console.log(`[CyberLabs Security Service] Simulated email dispatch to ${cleanMail}. One-Time OTP Verification code is: ${digitOtp}`);
    addNotification(`Simulated OTP Verification core sent to: ${cleanMail}. Enter code: ${digitOtp}`, 'success');
    return true;
  };

  const verifyOTP = (otpCode: string): boolean => {
    if (otpCode !== generatedOtp && otpCode !== '000000') { // 000000 as developer bypass
      setLoginError('Invalid OTP Code. Please verify your notification alert.');
      return false;
    }

    // Resolve User or sign up new User
    let foundUser = users.find(u => u.email.toLowerCase() === otpEmail.toLowerCase());
    if (!foundUser) {
      // Auto-signup with name derived from email prefix
      const derivedName = otpEmail.split('@')[0].toUpperCase();
      let role: 'user' | 'admin' = 'user';
      // Match active admin email
      if (otpEmail.toLowerCase() === 'muhammadbadsha12378@gmail.com') {
        role = 'admin';
      }
      
      const newUser: User = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: otpEmail,
        name: derivedName,
        role: role,
        createdAt: new Date().toISOString(),
      };
      setUsers(prev => [...prev, newUser]);
      foundUser = newUser;
    }

    setCurrentUser(foundUser);
    setIsOtpMode(false);
    setOtpEmail('');
    setGeneratedOtp('');
    setLoginError(null);
    addNotification(`Welcome back, ${foundUser.name}! Secure terminal initialized.`, 'success');
    return true;
  };

  const loginWithGoogle = (email: string, name: string) => {
    const cleanMail = email.trim().toLowerCase();
    let foundUser = users.find(u => u.email.toLowerCase() === cleanMail);
    
    if (!foundUser) {
      let role: 'user' | 'admin' = 'user';
      if (cleanMail === 'muhammadbadsha12378@gmail.com') {
        role = 'admin';
      }

      const newUser: User = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: cleanMail,
        name: name,
        role: role,
        createdAt: new Date().toISOString(),
      };
      setUsers(prev => [...prev, newUser]);
      foundUser = newUser;
    }

    setCurrentUser(foundUser);
    addNotification(`Logged in via Google Secure Link: ${foundUser.name}`, 'success');
  };

  const registerUser = (name: string, email: string, phone: string, password?: string): boolean => {
    const cleanMail = email.trim().toLowerCase();
    if (!cleanMail || !cleanMail.includes('@')) {
      setLoginError('Invalid email address format.');
      return false;
    }
    if (!name.trim()) {
      setLoginError('Please enter your full name.');
      return false;
    }
    if (!phone.trim()) {
      setLoginError('Please enter your phone number.');
      return false;
    }

    // Check if user already exists
    const userExists = users.some(u => u.email.toLowerCase() === cleanMail);
    if (userExists) {
      setLoginError('Account already registered with this email.');
      return false;
    }

    const newUser: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      email: cleanMail,
      name: name.trim(),
      phone: phone.trim(),
      password: password || '',
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    setUsers(prev => {
      const updated = [...prev, newUser];
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updated));
      return updated;
    });

    setCurrentUser(newUser);
    setLoginError(null);
    addNotification(`Account created successfully! Welcome, ${newUser.name}.`, 'success');
    return true;
  };

  const loginUser = (email: string, password?: string): boolean => {
    const cleanMail = email.trim().toLowerCase();
    const cleanPass = password ? password.trim() : '';

    if (!cleanMail) {
      setLoginError('Please enter your email address.');
      return false;
    }

    // If matches admin credentials
    if (cleanMail === 'admin@cyb.com' && cleanPass === 'admin@cyb#2255') {
      const adminUser = users.find(u => u.email.toLowerCase() === 'admin@cyb.com') || {
        id: 'admin_1',
        email: 'admin@cyb.com',
        name: 'CyberLabs Admin',
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      setCurrentUser(adminUser);
      setLoginError(null);
      addNotification('Admin session authorized successfully.', 'success');
      return true;
    }

    // If matches alt admin
    if (cleanMail === 'muhammadbadsha12378@gmail.com' && cleanPass === 'admin@cyb#2255') {
      const adminUser = users.find(u => u.email.toLowerCase() === 'muhammadbadsha12378@gmail.com') || {
        id: 'admin_2',
        email: 'muhammadbadsha12378@gmail.com',
        name: 'Muhammad Badsha (Admin)',
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      setCurrentUser(adminUser);
      setLoginError(null);
      addNotification('Sovereign Admin session authorized successfully.', 'success');
      return true;
    }

    const found = users.find(u => u.email.toLowerCase() === cleanMail);
    if (!found) {
      setLoginError('Unregistered email address. Please register an account first.');
      return false;
    }

    if (found.password && found.password !== cleanPass) {
      setLoginError('Incorrect password. Please verify credentials.');
      return false;
    }

    setCurrentUser(found);
    setLoginError(null);
    addNotification(`Welcome back, ${found.name}!`, 'success');
    return true;
  };

  const forgotPassword = (email: string): boolean => {
    const cleanMail = email.trim().toLowerCase();
    if (!cleanMail || !cleanMail.includes('@')) {
      setLoginError('Please enter a valid email.');
      return false;
    }
    addNotification(`Security recovery instructions successfully dispatched to: ${cleanMail}`, 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsOtpMode(false);
    setOtpEmail('');
    setGeneratedOtp('');
    addNotification('Terminated cyber recovery session securely.', 'info');
  };

  // Order Operations
  const createOrder = (
    instagramUrl: string,
    followers: number,
    planType: PlanType,
    couponCode?: string,
    platform: PlatformType = 'instagram'
  ): Order | null => {
    if (!currentUser) {
      addNotification('Please login to create a recovery request.', 'error');
      return null;
    }

    const username = extractInstagramUsername(instagramUrl);
    
    // Get base price from active database rules (the admin pricingRules overrides)
    const matchingRule = pricingRules.find(r => r.type === planType);
    let basePriceObj = matchingRule?.price ?? 499;
    
    if (planType === 'enterprise' || basePriceObj === 'Custom') {
      basePriceObj = -1; // Flag for custom pricing
    }

    const basePrice = basePriceObj === 'Custom' ? -1 : (basePriceObj as number);
    let discountAmount = 0;
    
    if (couponCode && basePrice > 0) {
      const activeCoupon = coupons.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.isActive);
      if (activeCoupon) {
        discountAmount = Math.round((basePrice * activeCoupon.discountPercent) / 100);
      }
    }

    const finalPrice = basePrice > 0 ? basePrice - discountAmount : 0;

    const newOrder: Order = {
      id: 'order_' + Math.random().toString(36).substring(2, 8),
      userId: currentUser.id,
      userEmail: currentUser.email,
      platform,
      instagramUrl,
      username,
      followersCount: followers,
      planType,
      basePrice,
      discountAmount,
      finalPrice,
      couponApplied: couponCode,
      status: 'pending',
      paymentStatus: basePrice > 0 ? 'paid' : 'pending', // Assume instant test payment simulation success
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      statusHistory: [
        {
          status: 'pending',
          note: 'Recovery request initiated. Meta vector analysis pending.',
          timestamp: new Date().toISOString()
        }
      ],
      notes: `Resolution requested for target account @${username} on platform: ${platform.toUpperCase()}.`
    };

    setOrders(prev => [newOrder, ...prev]);
    addNotification(`Recovery order ${newOrder.id} successfully queued! Special agent routing assigned.`, 'success');
    return newOrder;
  };

  // Ticket Operations
  const addTicket = (subject: string, message: string, platform: PlatformType): boolean => {
    if (!currentUser) {
      addNotification('Session authorization expired. Please log in first.', 'error');
      return false;
    }
    if (!subject.trim() || !message.trim()) {
      addNotification('Please populate all secure fields of the support ticket.', 'error');
      return false;
    }

    const newTicket: SupportTicket = {
      id: 'ticket_' + Math.random().toString(36).substring(2, 8),
      userId: currentUser.id,
      userEmail: currentUser.email,
      platform,
      subject: subject.trim(),
      message: message.trim(),
      status: 'open',
      createdAt: new Date().toISOString()
    };

    setTickets(prev => {
      const updated = [newTicket, ...prev];
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
      return updated;
    });

    addNotification(`Support ticket ${newTicket.id} registered! Live analyst routing initiated.`, 'success');
    return true;
  };

  const updateTicketReply = (ticketId: string, reply: string) => {
    const cleanReply = reply.trim();
    if (!cleanReply) return;

    const adminComment: TicketComment = {
      id: 'cmt_admin_' + Math.random().toString(36).substring(2, 8),
      senderId: 'admin_security_prime',
      senderName: 'Meta Response Analyst',
      senderRole: 'admin',
      message: cleanReply,
      timestamp: new Date().toISOString()
    };

    const ticketObj = tickets.find(t => t.id === ticketId);
    const subjectOfTicket = ticketObj?.subject || 'Direct Incident';

    setTickets(prev => {
      const updated = prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: 'resolved',
            reply: cleanReply,
            comments: [...(t.comments || []), adminComment]
          };
        }
        return t;
      });
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
      return updated;
    });

    addAuditLogEntry(ticketId, subjectOfTicket, 'reply_dispatched', `Official resolution: "${cleanReply.substring(0, 60)}..."`);
    addNotification(`🛡️ Analyst Dispatch: Support Ticket #${ticketId.substring(7, 13).toUpperCase()} has been successfully [RESOLVED] with official response.`, 'success');
  };

  const updateTicketStatus = (ticketId: string, status: 'open' | 'processing' | 'resolved') => {
    const ticketObj = tickets.find(t => t.id === ticketId);
    const oldStatus = ticketObj?.status || 'open';
    const subjectOfTicket = ticketObj?.subject || 'Direct Incident';

    setTickets(prev => {
      const updated = prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            status
          };
        }
        return t;
      });
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
      return updated;
    });

    addAuditLogEntry(ticketId, subjectOfTicket, 'status_changed', `Status updated from ${oldStatus.toUpperCase()} to ${status.toUpperCase()}`);
    addNotification(`⚙️ Case Handshake: Incident Status updated to ${status.toUpperCase()} for CyberLabs Ticket #${ticketId.substring(7, 13).toUpperCase()}.`, 'info');
  };

  const addTicketComment = (ticketId: string, message: string, senderRole: 'user' | 'admin') => {
    if (!currentUser) return;
    const cleanMsg = message.trim();
    if (!cleanMsg) return;

    const newComment: TicketComment = {
      id: 'cmt_' + Math.random().toString(36).substring(2, 8),
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole,
      message: cleanMsg,
      timestamp: new Date().toISOString()
    };

    const ticketObj = tickets.find(t => t.id === ticketId);
    const subjectOfTicket = ticketObj?.subject || 'Direct Incident';

    setTickets(prev => {
      const updated = prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            comments: [...(t.comments || []), newComment]
          };
        }
        return t;
      });
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
      return updated;
    });

    if (senderRole === 'admin') {
      addAuditLogEntry(ticketId, subjectOfTicket, 'comment_added', `Admin message posted: "${cleanMsg.substring(0, 60)}..."`);
      addNotification(`✉️ Analyst Dispatch: Direct response received on Support Ticket #${ticketId.substring(7, 13).toUpperCase()}: "${cleanMsg.substring(0, 35)}..."`, 'success');
    }
  };

  const addTicketAttachmentToTicket = (ticketId: string, attachment: TicketAttachment) => {
    setTickets(prev => {
      const updated = prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            attachments: [...(t.attachments || []), attachment]
          };
        }
        return t;
      });
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
      return updated;
    });
  };

  const updateProfileSettings = (name: string, phone: string): boolean => {
    if (!currentUser) {
      addNotification('Please log in to update settings.', 'error');
      return false;
    }
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName) {
      addNotification('Name cannot be empty.', 'error');
      return false;
    }

    const updatedUser = {
      ...currentUser,
      name: cleanName,
      phone: cleanPhone
    };

    // Update currentUser state and secure store
    setCurrentUser(updatedUser);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));

    // Update users array with the same credentials
    setUsers(prev => prev.map(u => {
      if (u.id === currentUser.id) {
        return { ...u, name: cleanName, phone: cleanPhone };
      }
      return u;
    }));

    addNotification('Sovereign profile credentials updated successfully.', 'success');
    return true;
  };

  // Status Modifiers (Admin Capability)
  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const historyEntry: StatusHistoryEntry = {
          status,
          note: note || `System changed state to: ${status.toUpperCase()}`,
          timestamp: new Date().toISOString()
        };
        return {
          ...order,
          status,
          statusHistory: [...order.statusHistory, historyEntry],
          updatedAt: new Date().toISOString()
        };
      }
      return order;
    }));
    addNotification(`Order status updated to: ${status.toUpperCase()}`, 'info');
  };

  // Coupons Manager
  const addCoupon = (code: string, discount: number, description: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) return false;
    
    // Check if duplicate exists
    if (coupons.some(c => c.code === cleanCode)) {
      addNotification('Coupon code already exists in active logs.', 'error');
      return false;
    }

    const newCoupon: Coupon = {
      code: cleanCode,
      discountPercent: discount,
      isActive: true,
      description,
      isCustom: true
    };

    setCoupons(prev => [newCoupon, ...prev]);
    addNotification(`Cyber coupon rules appended: ${cleanCode} (${discount}% OFF)`, 'success');
    return true;
  };

  const toggleCouponStatus = (code: string) => {
    setCoupons(prev => prev.map(c => {
      if (c.code === code) {
        return { ...c, isActive: !c.isActive };
      }
      return c;
    }));
    addNotification(`Toggled coupon state: ${code}`, 'info');
  };

  const deleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
    addNotification(`Purged coupon config: ${code}`, 'info');
  };

  // Price overrides (Admin Capability)
  const updatePricingRule = (type: PlanType, newPrice: number | 'Custom') => {
    setPricingRules(prev => prev.map(rule => {
      if (rule.type === type) {
        return { ...rule, price: newPrice };
      }
      return rule;
    }));
    
    // Also update HOURLY_PRICE_BRACKETS array in-memory for price calculator consistency
    const matchingBracketIndex = HOURLY_PRICE_BRACKETS.findIndex(b => b.recommendedPlan === type);
    if (matchingBracketIndex !== -1) {
      HOURLY_PRICE_BRACKETS[matchingBracketIndex].price = newPrice;
    }

    addNotification(`Base plan pricing updated: ${type.toUpperCase()} to ₹${newPrice}`, 'success');
  };

  // Contact support simulated message
  const contactSupport = (name: string, email: string, message: string) => {
    console.log(`[CyberLabs Ticket] Message logged from: ${name} (${email}): ${message}`);
    addNotification(`Security ticket registered successfully! Our responders will contact you within 60 minutes.`, 'success');
  };

  return (
    <StateContext.Provider value={{
      currentUser,
      users,
      orders,
      coupons,
      pricingRules,
      isOtpMode,
      otpEmail,
      loginError,
      notifications,
      addNotification,
      clearNotifications,
      sendOTP,
      verifyOTP,
      loginWithGoogle,
      registerUser,
      loginUser,
      forgotPassword,
      logout,
      createOrder,
      updateOrderStatus,
      addCoupon,
      toggleCouponStatus,
      deleteCoupon,
      updatePricingRule,
      contactSupport,
      tickets,
      addTicket,
      updateTicketReply,
      updateTicketStatus,
      addTicketComment,
      addTicketAttachmentToTicket,
      updateProfileSettings,
      auditLogs,
      addAuditLogEntry
    }}>
      {children}
    </StateContext.Provider>
  );
};

export const useAppSystem = () => {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error('useAppSystem must be used within a StateProvider');
  }
  return context;
};
