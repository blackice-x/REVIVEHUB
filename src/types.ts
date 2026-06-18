/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
  phone?: string;
  password?: string;
}

export type PlanType = 'basic' | 'starter' | 'premium' | 'pro' | 'enterprise';

export type PlatformType = 'instagram' | 'facebook' | 'whatsapp' | 'tiktok' | 'youtube' | 'twitter';

export interface TicketComment {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'user' | 'admin';
  message: string;
  timestamp: string;
}

export interface TicketAttachment {
  name: string;
  size: string;
  dataUrl: string; // Base64 encoding for client-side storage persistence 
  type: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userEmail: string;
  subject: string;
  message: string;
  platform: PlatformType;
  status: 'open' | 'resolved' | 'processing';
  reply?: string;
  createdAt: string;
  comments?: TicketComment[];
  attachments?: TicketAttachment[];
}

export type OrderStatus = 'pending' | 'processing' | 'recovering' | 'secured' | 'refunded' | 'failed';

export interface StatusHistoryEntry {
  status: OrderStatus;
  note: string;
  timestamp: string;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  platform?: PlatformType; // Platform type if applicable, defaults to 'instagram'
  instagramUrl: string; // Used for profile link regardless of platform
  username: string;
  followersCount: number;
  planType: PlanType;
  basePrice: number; // in INR
  discountAmount: number; // in INR
  finalPrice: number;
  couponApplied?: string;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Coupon {
  code: string;
  discountPercent: number; // e.g. 10 for 10%
  isActive: boolean;
  description: string;
  isCustom?: boolean;
}

export interface Review {
  id: string;
  name: string;
  username: string;
  rating: number;
  comment: string;
  followers: string;
  date: string;
  verified: boolean;
}

export interface PricingPlan {
  type: PlanType;
  name: string;
  price: number | 'Custom';
  features: string[];
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AuditLogEntry {
  id: string;
  ticketId: string;
  ticketSubject: string;
  action: 'status_changed' | 'reply_dispatched' | 'comment_added';
  operator: string;
  details: string;
  timestamp: string;
}

