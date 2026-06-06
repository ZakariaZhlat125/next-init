'use client';

export function JoinGridCTA() {
  return (
    <section className="px-8 md:px-32 pb-16">
      <div className="max-w-4xl mx-auto glass-card p-12 text-center relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary-container/10 blur-[60px] rounded-full"></div>
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-secondary/10 blur-[60px] rounded-full"></div>
        <h2 className="font-headline-md text-display-lg text-primary-container mb-6">Ready to Interface?</h2>
        <p className="font-body-md text-body-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
          We are always looking for high-capacity operatives to join the Nexus Protocol. If you possess elite-tier logic, architecturally sound code, and a drive for the futuristic, we want you.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button className="bg-primary-container text-on-primary font-label-caps text-label-caps px-12 py-6 rounded hover:shadow-[0_0_20px_rgba(0,242,255,0.8)] transition-all">
            View Open Terminals
          </button>
          <button className="border border-primary-container text-primary-container font-label-caps text-label-caps px-12 py-6 rounded hover:bg-primary-container/10 transition-all">
            Request Credentials
          </button>
        </div>
      </div>
    </section>
  );
}
