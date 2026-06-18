/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showIconOnly?: boolean;
  centered?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  showIconOnly = false, 
  centered = false,
  size = 'md' 
}) => {
  // Dimensions and styling based on size
  let iconSize = 'w-9 h-9';
  let titleSize = 'text-base';
  let subtitleSize = 'text-[9px]';
  
  if (size === 'sm') {
    iconSize = 'w-7 h-7';
    titleSize = 'text-xs';
    subtitleSize = 'text-[8px]';
  } else if (size === 'lg') {
    iconSize = 'w-14 h-14';
    titleSize = 'text-2xl';
    subtitleSize = 'text-[11px]';
  } else if (size === 'xl') {
    iconSize = 'w-28 h-28';
    titleSize = 'text-4xl';
    subtitleSize = 'text-[13px]';
  }

  // The custom high-fidelity SVG reproduces the user-uploaded image emblem:
  // - Shield with rounded medieval top
  // - Keyhole representation inside an Instagram camera outline
  // - A brilliant cosmic orbit hoop swinging in front and behind
  const logoGraphic = (
    <div className={`relative ${iconSize} shrink-0 select-none mr-1 flex items-center justify-center`}>
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" /> {/* purple-400 */}
            <stop offset="50%" stopColor="#a855f7" /> {/* purple-500 */}
            <stop offset="100%" stopColor="#4f46e5" /> {/* indigo-600 */}
          </linearGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" /> {/* pink-400 */}
            <stop offset="40%" stopColor="#c084fc" /> {/* purple-400 */}
            <stop offset="100%" stopColor="#7c3aed" /> {/* violet-600 */}
          </linearGradient>
          <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>

        {/* Orbit Ring Background Pass */}
        {/* We draw the back half of the 3D orbit ring behind the shield */}
        <path
          d="M 12 68 C 12 55, 108 30, 108 45"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Shield Structure */}
        <path
          d="M 60 15 
             C 80 15, 95 10, 95 10 
             C 95 35, 98 75, 60 108 
             C 22 75, 25 35, 25 10 
             C 25 10, 40 15, 60 15 Z"
          fill="rgba(8, 4, 24, 0.85)"
          stroke="url(#shieldGrad)"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Inner camera body container */}
        <rect
          x="42"
          y="38"
          width="36"
          height="36"
          rx="9"
          fill="none"
          stroke="url(#shieldGrad)"
          strokeWidth="3.5"
        />

        {/* Camera Indicator Dot */}
        <circle cx="71" cy="45" r="2.5" fill="#f472b6" />

        {/* keyhole shape representing safety + recovery */}
        <path
          d="M 60 48 
             A 6 6 0 1 0 60 58 
             L 63 68 
             L 57 68 Z"
          fill="url(#shieldGrad)"
          stroke="rgba(8,4,24,0.5)"
          strokeWidth="0.5"
        />

        {/* Orbit Ring Foreground Pass */}
        {/* To simulate 3D occlusion, we draw the front part of the hoop overlapping the shield */}
        <path
          d="M 110 46 
             C 112 60, 4 92, 6 78
             C 7 76, 20 70, 36 64"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          filter="drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.4))"
        />
      </svg>
    </div>
  );

  if (showIconOnly) {
    return logoGraphic;
  }

  return (
    <div className={`flex ${centered ? 'flex-col items-center text-center' : 'items-center'} ${className}`}>
      {logoGraphic}
      <div className={centered ? 'mt-4' : 'ml-2.5 flex flex-col justify-center'}>
        {/* "Revive" in gorgeous elegant thin Roman/Avalon styled text, "Hub" in bold */}
        <h1 className={`${titleSize} text-white tracking-tight leading-none`}>
          <span className="font-display font-light italic tracking-normal text-purple-200">Revive</span>
          <span className="font-sans font-extrabold uppercase bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-300">Hub</span>
        </h1>
        
        {/* ACCOUNT RECOVERY text with thin sidebars (unless size is too small) */}
        <div className={`flex items-center gap-1.5 ${centered ? 'justify-center' : ''} mt-1`}>
          {size !== 'sm' && <div className="h-[1px] w-2.5 bg-purple-500/30" />}
          <span className={`${subtitleSize} text-purple-400/80 font-mono tracking-[0.2em] font-medium uppercase whitespace-nowrap`}>
            Account Recovery
          </span>
          {size !== 'sm' && <div className="h-[1px] w-2.5 bg-purple-500/30" />}
        </div>
      </div>
    </div>
  );
};
