/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coupon, PricingPlan, Review, FAQItem, PlanType } from './types';

// Pricing Plans Config
export const PRICING_PLANS: PricingPlan[] = [
  {
    type: 'basic',
    name: 'Basic Recovery',
    price: 499,
    description: 'Perfect for personal profiles and small creators',
    features: [
      'Standard support (Email/Chat)',
      '24–72 hour queue processing',
      'Targeted restore vector analysis',
      'Secure status updates'
    ]
  },
  {
    type: 'starter',
    name: 'Starter Recovery',
    price: 999,
    description: 'Recommended for growing brand or creator profiles',
    features: [
      'Faster processing (12-36 hours)',
      'Priority support line',
      'Advanced recovery vectors',
      'Secure security shielding guidelines'
    ]
  },
  {
    type: 'premium',
    name: 'Premium Recovery',
    price: 1499,
    description: 'High-priority handling for business & verified accounts',
    features: [
      'Dedicated support engineer',
      '8–24 hours accelerated queue',
      'Multi-vector API restoration attempts',
      'Post-recovery account security audit'
    ]
  },
  {
    type: 'pro',
    name: 'Pro Recovery',
    price: 2499,
    description: 'The ultimate shield for critical accounts',
    features: [
      'VIP support with phone/direct line',
      'Ultra-fast turnaround (< 8 hours)',
      'Exotic vulnerability exploit mitigation',
      'Complimentary 1-year cybersecurity shield'
    ]
  },
  {
    type: 'enterprise',
    name: 'Enterprise Shield',
    price: 'Custom',
    description: 'Designed for high-profile influencers and agencies',
    features: [
      'Custom legal/business support channels',
      'Immediate dedicated expert response team',
      'Advanced zero-day security shielding',
      'Custom pricing contract structures'
    ]
  }
];

// Coupon lists
export const DEFAULT_COUPONS: Coupon[] = [
  { code: 'CYPWELCOME', discountPercent: 10, isActive: true, description: '10% Welcome Discount for newcomers' },
  { code: 'CYPVIP', discountPercent: 15, isActive: true, description: '15% Elite Tier recovery code' },
  { code: 'CYP20', discountPercent: 20, isActive: true, description: '20% Limited Time cybersecurity promotion' },
  { code: 'CYP-ABX72', discountPercent: 10, isActive: true, description: 'System Generated Campaign Code' },
  { code: 'CYP-KLQ91', discountPercent: 12, isActive: true, description: 'System Generated Campaign Code' },
  { code: 'CYP-RTM54', discountPercent: 15, isActive: true, description: 'System Generated Campaign Code' },
  { code: 'CYP-WEJ88', discountPercent: 18, isActive: true, description: 'System Generated Campaign Code' }
];

// Generates random serial-like coupon code CYP-XXXXX
export function generateRandomCouponCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  let randStr = '';
  for (let i = 0; i < 3; i++) {
    randStr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  for (let i = 0; i < 2; i++) {
    randStr += digits.charAt(Math.floor(Math.random() * digits.length));
  }
  return `CYP-${randStr}`;
}

// Map followers count to appropriate pricing brackets
export interface FollowerPriceBracket {
  range: string;
  price: number | 'Custom';
  minFollowers: number;
  maxFollowers: number;
  recommendedPlan: PlanType;
}

export const HOURLY_PRICE_BRACKETS: FollowerPriceBracket[] = [
  { range: '0 - 5K', price: 499, minFollowers: 0, maxFollowers: 5000, recommendedPlan: 'basic' },
  { range: '5K - 20K', price: 999, minFollowers: 5001, maxFollowers: 20000, recommendedPlan: 'starter' },
  { range: '20K - 50K', price: 1499, minFollowers: 20001, maxFollowers: 50000, recommendedPlan: 'premium' },
  { range: '50K - 100K', price: 2499, minFollowers: 50001, maxFollowers: 100000, recommendedPlan: 'pro' },
  { range: '100K+', price: 'Custom', minFollowers: 100001, maxFollowers: Infinity, recommendedPlan: 'enterprise' }
];

export function getPriceBracketDetails(followers: number): FollowerPriceBracket {
  return HOURLY_PRICE_BRACKETS.find(
    b => followers >= b.minFollowers && followers <= b.maxFollowers
  ) || HOURLY_PRICE_BRACKETS[0];
}

// Clean up/Extract instagram username from URL
export function extractInstagramUsername(url: string): string {
  if (!url) return '';
  const clean = url.trim().toLowerCase();
  
  // Test if they just typed the username without the full URL
  if (!clean.includes('/') && !clean.includes('instagram.com')) {
    return clean.replace('@', '');
  }

  try {
    // Regex matches common instagram URL structures:
    // https://instagram.com/username
    // http://www.instagram.com/username/?hl=en
    // @username
    const regex = /(?:https?:\/\/)?(?:www\.)?instagram\.com\/([a-zA-Z0-9_\.]+)/i;
    const match = clean.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  } catch (e) {
    // Return fallback
  }

  // Last resort: extract last segment
  const segments = clean.split('/').filter(Boolean);
  const last = segments[segments.length - 1];
  if (last) {
    return last.split('?')[0].replace('@', '');
  }
  return 'instagram_user';
}

// Customer Reviews Data
export const TESTIMONIAL_REVIEWS: Review[] = [
  {
    id: 'rev1',
    name: 'Anusha Sharma',
    username: '@anushasharma.fit',
    rating: 5,
    comment: 'My professional wellness account with 18K followers got completely disabled overnight due to a false community guidelines report. CyberLabs got my login restored in under 24 hours. Well worth the price!',
    followers: '18K followers',
    date: '2 days ago',
    verified: true
  },
  {
    id: 'rev2',
    name: 'Rohit Verma',
    username: '@rohitv.vlogs',
    rating: 5,
    comment: 'Exceptional service. I tried all Instagram appeals for weeks with zero luck. Found CyberLabs, entered my URL, estimated the ₹1,499 plan, applied "CYP20" for a nice discount, and they recovered it! Truly lifesavers.',
    followers: '42K followers',
    date: '1 week ago',
    verified: true
  },
  {
    id: 'rev3',
    name: 'Pooja Hegde',
    username: '@pooja_boutique',
    rating: 5,
    comment: 'This recovery engine is incredibly transparent. The instant pricing helper matched my followers count exact bracket. I was skeptical but the secure user portal kept me updated till my shop was online again.',
    followers: '8.5K followers',
    date: '2 weeks ago',
    verified: true
  },
  {
    id: 'rev4',
    name: 'Devansh K.',
    username: '@devansh_tech',
    rating: 4,
    comment: 'Solid security panel, streamlined tracking codes, and helpful support. My personal gaming account got flagged and disabled. Recovery process is transparent and very simple.',
    followers: '4.2K followers',
    date: '3 weeks ago',
    verified: true
  }
];

// FAQs lists
export const SERVICE_FAQS: FAQItem[] = [
  {
    question: 'How do accounts get disabled on Instagram, and can you recover them?',
    answer: 'Accounts are typically disabled due to intellectual property disputes, suspicious automated logins, mass cyber spam reporting, or automated algorithm errors. CyberLabs employs advanced cybersecurity restoration procedures, white-hat legal protocols, and authorized meta partnership contacts to systematically investigate and appeal your specific case.'
  },
  {
    question: 'How does your follower-based pricing system work?',
    answer: 'Our pricing is scaled directly by file sizes, audit complexity, and resource constraints related to account sizes. Smaller accounts (0-5K followers) take significantly less forensic resources and are priced at ₹499. Large influencer accounts with over 100K followers require bespoke legal and priority cybersecurity escalations, which qualify for custom pricing.'
  },
  {
    question: 'What is the refund guarantee if my account is not restorable?',
    answer: 'If our cybersecurity specialists identify that your account is permanently deleted by Meta and completely unrecoverable, we initiate an immediate refund of 100% of your plan fees. A diagnostic processing fee is never charged, keeping our service completely risk-free.'
  },
  {
    question: 'Can I apply custom promotional discount coupons?',
    answer: 'Yes! We support multiple active campaigns like CYPWELCOME (10% off), CYPVIP (15% off), or CYP20 (20% off) directly inside our checkout screens and user dashboard. We also release periodic serial campaigns (e.g. CYP-XXXXX) for registered accounts.'
  },
  {
    question: 'Is my personal data or credentials private and secure?',
    answer: 'CyberLabs does NOT ask for your secondary account password. All secure restoring processes are carried out via standard external validation and secure verification channels without compromising your credential privacy.'
  }
];

// Simple Simulated Invoice Generator
export function downloadOrderInvoicePDF(order: {
  id: string;
  username: string;
  planType: string;
  followersCount: number;
  createdAt: string;
  finalPrice: number;
  discountAmount: number;
  basePrice: number;
  couponApplied?: string;
}) {
  const invoiceNum = `INV-${order.id.substring(0, 8).toUpperCase()}`;
  const dStr = new Date(order.createdAt).toLocaleDateString();
  const invoiceContent = `
========================================
       CYBERLABS RECOVERY - INVOICE
========================================
Receipt Number: ${invoiceNum}
Date Issued: ${dStr}
Account Target: @${order.username}

----------------------------------------
SERVICE DETAILS:
Plan Selected: ${order.planType.toUpperCase()} Recovery
Estimated Followers: ${order.followersCount.toLocaleString()}
Status: COMPLETED & SECURED
----------------------------------------

Base Price:       ₹${order.basePrice}
Coupon Code:      ${order.couponApplied || 'N/A'}
Discount:        -₹${order.discountAmount}
========================================
TOTAL VALUE PAID : ₹${order.finalPrice}
========================================

Thank you for choosing CyberLabs Recovery.
All transactions are secured by end-to-end
encrypted meta-appealing protocols.
----------------------------------------
Support Email: support@cyberlabs.security
`;

  // Create a blob and download it as a raw text invoice, representing a mock-PDF
  const blob = new Blob([invoiceContent], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${invoiceNum}-cyberlabs.txt`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
