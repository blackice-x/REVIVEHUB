/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { StateProvider, useAppSystem } from './context/StateContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PriceChecker } from './components/PriceChecker';
import { Pricing } from './components/Pricing';
import { Features } from './components/Features';
import { Reviews } from './components/Reviews';
import { ContactForm } from './components/ContactForm';
import { Dashboard } from './components/Dashboard';
import { SupportCenter } from './components/SupportCenter';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

function AppLayout() {
  const [activeTab, setActiveTab] = useState('home');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const scrollToPriceChecker = () => {
    const el = document.getElementById('price-checker');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact-and-faq');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlanSelection = (planType: string) => {
    scrollToPriceChecker();
    // Pre-fill parameters on the DOM inputs directly or prompt
    const followerInputEl = document.getElementById('input-checker-followers') as HTMLInputElement;
    if (followerInputEl) {
      let sampleFollowers = '2500';
      if (planType === 'starter') sampleFollowers = '12000';
      if (planType === 'premium') sampleFollowers = '35000';
      if (planType === 'pro') sampleFollowers = '75000';
      if (planType === 'enterprise') sampleFollowers = '150000';
      
      followerInputEl.value = sampleFollowers;
      // Trigger native input event so React state updates
      const event = new Event('input', { bubbles: true });
      followerInputEl.dispatchEvent(event);
    }

    const urlInputEl = document.getElementById('input-checker-url') as HTMLInputElement;
    if (urlInputEl && !urlInputEl.value) {
      urlInputEl.focus();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 flex flex-col justify-between selection:bg-purple-600/30 selection:text-white">
      {/* Structural Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenAuth={() => setIsAuthOpen(true)}
        onScrollToPriceChecker={scrollToPriceChecker}
      />

      {/* Dynamic Tab Views container */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <>
            <Hero 
              onScrollToPriceChecker={scrollToPriceChecker} 
              onScrollToContact={scrollToContact} 
            />
            
            <PriceChecker 
              onOpenAuth={() => setIsAuthOpen(true)} 
              onNavigateToDashboard={() => setActiveTab('dashboard')} 
            />
            
            <Pricing 
              onPlanSelect={handlePlanSelection} 
            />

            <Features />
            
            <Reviews />
            
            <ContactForm />
          </>
        )}

        {activeTab === 'dashboard' && <Dashboard />}

        {activeTab === 'tickets' && <SupportCenter />}

        {activeTab === 'admin' && <AdminPanel />}
      </main>

      {/* Corporate Legal Footer */}
      <Footer />

      {/* Cryptographic Auth Terminal Modal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <StateProvider>
      <AppLayout />
    </StateProvider>
  );
}
