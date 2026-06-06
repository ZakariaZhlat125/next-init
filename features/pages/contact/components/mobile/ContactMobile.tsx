'use client';

import { ContactForm } from '../ContactForm';
import { TerminalAccess } from '../TerminalAccess';
import { NodeLocations } from '../NodeLocations';

export function ContactMobile() {
  return (
    <main className="flex-1 w-full relative min-h-screen pt-[80px]">
      {/* Decorative atmospheric glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-gutter py-xl relative z-10">
        <header className="mb-lg">
          <h1 className="font-display text-display-lg-mobile text-on-surface mb-sm">Initialize Contact</h1>
          <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl">
            Establish a direct connection with our core network. Submit your protocol parameters below or utilize terminal access for immediate routing.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-lg">
          {/* Contact Form Area */}
          <div className="glass-panel rounded-xl p-md shadow-neon">
            <ContactForm />
          </div>

          {/* Terminal Access Card */}
          <div className="glass-panel rounded-xl p-md border-l-4 border-l-secondary-container">
            <h3 className="font-display text-headline-md text-on-surface mb-sm flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary-container">code</span>
              Terminal Access
            </h3>
            <div className="bg-black/50 p-sm rounded font-mono text-code-sm text-secondary-fixed-dim border border-white/5 mb-sm">
              &gt; ping nexus_hq<br />
              &gt; routing standard inquiries...<br />
              <span className="text-primary">support@nexus-saas.net</span>
            </div>
            <div className="bg-black/50 p-sm rounded font-mono text-code-sm text-secondary-fixed-dim border border-white/5">
              &gt; init voice_protocol<br />
              &gt; establishing secure line...<br />
              <span className="text-primary">+1 (888) 010-1101</span>
            </div>
          </div>

          {/* Map Card */}
          <div className="glass-panel rounded-xl p-md flex-1 flex flex-col relative overflow-hidden group min-h-[300px]">
            <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none group-hover:bg-black/20 transition-all" />
            <div className="relative z-20 mb-auto">
              <h3 className="font-display text-headline-md text-on-surface flex items-center gap-sm drop-shadow-md">
                <span className="material-symbols-outlined text-primary">share_location</span>
                Physical Nodes
              </h3>
              <p className="font-mono text-label-caps text-primary uppercase mt-xs drop-shadow-md">Primary Server Location</p>
            </div>
            <div className="absolute inset-0 z-0 h-full w-full bg-gradient-to-br from-primary/20 to-secondary/10 opacity-60" />
          </div>
        </div>
      </div>
    </main>
  );
}
