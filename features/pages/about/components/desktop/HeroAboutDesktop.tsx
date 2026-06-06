'use client';

export function HeroAboutDesktop() {
  return (
    <section className="relative px-margin py-xl flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute -z-10 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
      </div>
      <div className="mb-base flex items-center gap-xs">
        <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-neon" />
        <span className="font-mono text-label-caps text-primary tracking-widest uppercase">
          Protocol Active: 2024.09.12
        </span>
      </div>
      <h1 className="font-display text-display-lg md:text-[80px] leading-tight mb-md max-w-4xl mx-auto">
        We <span className="text-primary italic neon-glow">Code</span> the Future
      </h1>
      <p className="font-sans text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-lg">
        NexusSaaS is a decentralized engineering collective forging the next era of high-frequency digital infrastructure. We don't just build software; we architect the protocols of tomorrow.
      </p>
      <div className="flex gap-md">
        <button className="px-lg py-md bg-primary text-on-primary font-mono text-label-caps hover:shadow-neon transition-all">
          Download Manifesto
        </button>
        <button className="px-lg py-md border border-primary text-primary font-mono text-label-caps hover:bg-primary/10 transition-all">
          View Github
        </button>
      </div>
    </section>
  );
}
