/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppSystem } from '../context/StateContext';
import { LayoutDashboard, Terminal, LogOut, Lock, LifeBuoy } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
  onScrollToPriceChecker: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onOpenAuth,
  onScrollToPriceChecker 
}) => {
  const { currentUser, logout, addNotification } = useAppSystem();

  const handleDashboardClick = () => {
    if (!currentUser) {
      addNotification('Authenticated terminal login required to query dashboard.', 'info');
      onOpenAuth();
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleTicketsClick = () => {
    if (!currentUser) {
      addNotification('Authenticated terminal login required to query support tickets.', 'info');
      onOpenAuth();
    } else {
      setActiveTab('tickets');
    }
  };

  const handleAdminClick = () => {
    if (!currentUser) {
      addNotification('Admin clearance verification required.', 'info');
      onOpenAuth();
    } else if (currentUser.role !== 'admin') {
      addNotification('Clearance level secondary user cannot parse Admin console.', 'error');
    } else {
      setActiveTab('admin');
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-purple-500/15 py-4 px-6 font-display font-medium">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <div 
          onClick={() => setActiveTab('home')}
          className="cursor-pointer text-white hover:opacity-95 transition-all"
        >
          <Logo size="sm" />
        </div>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex items-center gap-6 text-[10px] sm:text-xs font-display tracking-widest font-semibold uppercase">
          <button
            onClick={() => setActiveTab('home')}
            className={`p-2 transition-colors cursor-pointer ${
              activeTab === 'home' ? 'text-purple-400 border-b border-purple-400' : 'text-gray-400 hover:text-purple-300'
            }`}
          >
            HOMEVIEW
          </button>
          
          <button
            onClick={() => {
              setActiveTab('home');
              setTimeout(onScrollToPriceChecker, 100);
            }}
            className="p-2 text-gray-400 hover:text-purple-300 transition-colors cursor-pointer"
          >
            INSTANT CHECKER
          </button>

          <button
            onClick={handleDashboardClick}
            className={`p-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'dashboard' ? 'text-purple-400 border-b border-purple-400' : 'text-gray-400 hover:text-purple-300'
            }`}
          >
            <LayoutDashboard className="w-3 text-purple-400" />
            <span>USER PORTAL</span>
          </button>

          <button
            onClick={handleTicketsClick}
            className={`p-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'tickets' ? 'text-purple-400 border-b border-purple-400' : 'text-gray-400 hover:text-purple-300'
            }`}
          >
            <LifeBuoy className="w-3 text-purple-400" />
            <span>SUPPORT TICKETS</span>
          </button>

          {currentUser?.role === 'admin' && (
            <button
              onClick={handleAdminClick}
              className={`p-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'admin' ? 'text-emerald-400 border-b border-emerald-400' : 'text-gray-400 hover:text-emerald-300'
              }`}
            >
              <Terminal className="w-3 text-emerald-400" />
              <span>CONTROL CENTER</span>
            </button>
          )}
        </div>

        {/* SECURED LOGIN DISPATCH BUTTONS */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3">
              {/* Authenticated user indicators */}
              <div 
                onClick={handleDashboardClick}
                className="hidden sm:flex flex-col items-end cursor-pointer group"
              >
                <span className="text-xs font-semibold text-white group-hover:text-purple-400 transition-colors">
                  @{currentUser.name}
                </span>
                <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
                  {currentUser.role}
                </span>
              </div>

              {/* Log Out */}
              <button
                onClick={logout}
                className="p-2 bg-purple-950/20 hover:bg-purple-950/50 border border-purple-500/10 text-purple-400 hover:text-purple-300 rounded-lg transition-all"
                title="Disconnect Secure Session"
                id="btn-nav-logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg text-xs font-mono tracking-wide transition-all duration-200 flex items-center gap-1.5 shadow-md shadow-purple-600/10"
              id="btn-nav-login"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>TERMINAL LOGIN</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
