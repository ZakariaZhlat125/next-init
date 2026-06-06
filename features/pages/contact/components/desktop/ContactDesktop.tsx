'use client';

import { ContactForm } from '../ContactForm';
import { TerminalAccess } from '../TerminalAccess';
import { NodeLocations } from '../NodeLocations';
import { StatsBar } from '../StatsBar';

export function ContactDesktop() {
  return (
    <main className="pt-xl min-h-screen px-margin max-w-7xl mx-auto flex flex-col gap-lg pb-xl">
      {/* Hero Section */}
      <section className="mt-lg">
        <div className="flex flex-col gap-xs">
          <span className="font-mono text-label-caps text-primary tracking-widest uppercase">
            Encryption Level: Sigma-9
          </span>
          <h1 className="font-display text-display-lg text-primary">Initialize Contact</h1>
          <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl">
            Establish a secure uplink with the NexusSaaS architecture. Select your communication vector below to begin the handshake protocol.
          </p>
        </div>
      </section>

      {/* Main Interaction Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Protocol Submission (Form) */}
        <div className="lg:col-span-7 glass-panel p-md flex flex-col gap-md relative overflow-hidden">
          <div className="hazard-stripe absolute top-0 left-0 w-full h-1 opacity-50" />
          <div className="flex justify-between items-center border-b border-white/10 pb-xs">
            <h3 className="font-display text-headline-md text-primary-light flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary">encrypted</span>
              Protocol Submission
            </h3>
            <span className="font-mono text-code-sm text-primary/60">STATUS: UPLINK_READY</span>
          </div>
          <ContactForm />
        </div>

        {/* Terminal Access & Nodes */}
        <div className="lg:col-span-5 flex flex-col gap-gutter">
          <TerminalAccess />
          <NodeLocations />
        </div>
      </div>

      {/* Map Section */}
      <section className="glass-panel w-full h-[400px] overflow-hidden relative">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-surface-container-lowest">
            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/5 opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
          </div>
        </div>
        <div className="relative z-10 p-md h-full flex flex-col justify-end">
          <div className="flex items-center gap-sm bg-surface/80 backdrop-blur-md p-sm border border-primary/30 w-fit">
            <div className="w-3 h-3 bg-primary animate-pulse rounded-full" />
            <span className="font-mono text-code-sm text-primary">GLOBAL_MESH_LIVE_SIGNAL</span>
          </div>
        </div>
      </section>

      <StatsBar />
    </main>
  );
}
