/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TESTIMONIAL_REVIEWS } from '../utils';
import { Star, ShieldCheck, Instagram } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section id="customer-reviews" className="py-20 bg-black relative">
      <div className="max-w-6xl mx-auto px-4 font-sans relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-950/40 border border-purple-500/20 rounded-full inline-block mb-3">
            Module-05: Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
            Client <span className="text-purple-400">Testimonials</span>
          </h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Discover how creators, business owners, and influencers reclaimed their platform identities through our high-speed recovery system.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIAL_REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="p-5 rounded-2xl bg-black/40 border border-purple-500/10 glass-card flex flex-col justify-between"
            >
              <div>
                {/* User Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-white text-xs block">{review.name}</h4>
                    <span className="font-mono text-[10px] text-purple-400 flex items-center gap-0.5 mt-0.5">
                      <Instagram className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>{review.username}</span>
                    </span>
                  </div>
                  {review.verified && (
                    <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-950/30 border border-emerald-500/20 text-[9px] text-emerald-400 font-mono">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, fIdx) => (
                    <Star 
                      key={fIdx} 
                      className={`w-3.5 h-3.5 ${
                        fIdx < review.rating ? 'fill-purple-400 text-purple-400' : 'text-gray-700'
                      }`} 
                    />
                  ))}
                </div>

                {/* Text comment */}
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{review.comment}</p>
              </div>

              {/* Followers scale footer */}
              <div className="mt-5 pt-3 border-t border-purple-500/5 flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">SCALE: {review.followers}</span>
                <span className="text-[10px] font-mono text-purple-500/60">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
