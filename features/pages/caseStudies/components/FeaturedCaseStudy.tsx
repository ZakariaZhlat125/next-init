'use client';

export function FeaturedCaseStudy() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-xl">
      <div className="lg:col-span-8 glass-panel rounded-xl p-0 flex flex-col relative scanner">
        <img
          alt="Cybernetic Network Infrastructure"
          className="w-full h-[400px] object-cover opacity-60"
          data-alt="A high-tech digital server room with glowing cyan fiber optic cables snaking through dark metallic racks. The environment is immersed in a cool blue and deep charcoal atmosphere, with holographic data streams floating in the foreground. Sharp geometric glass panels reflect the neon light, creating a sophisticated glassmorphism effect. The overall mood is futuristic, orderly, and highly advanced."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfQhUkWsWkUi8hCbmMojWJSiorWAyr5c2g1Z6OaYTApkqsy7rOCXfHTu_FrATsVS4CsQnQpEt76_Tb8fYgxXROj6XWnMeSfxRE_jMKZJ1sOoW78zgYvHulJs7t3sw6W3U9ZhbdNehpSzBOfIylCcqLiS3zu1MFMF2CXEwt6WxuAHef48HbhYoKT202Y-XGJq3crdGCTECRCwNOwQaEBQPQZ3vBtTxEgxPGjSCcwREA5Bli0MH-tt1qNOH6mnTC3kNJqtG1RaH_f3Fh"
        />
        <div className="p-md md:p-lg">
          <div className="flex flex-wrap gap-sm mb-md">
            <span className="px-sm py-xs bg-primary-container/15 text-primary-container font-code-sm text-code-sm border border-primary-container/20">
              CASE_ID: AETHER_FLOW
            </span>
            <span className="px-sm py-xs bg-secondary/15 text-secondary font-code-sm text-code-sm border border-secondary/20">
              STATUS: COMPLETED
            </span>
          </div>
          <h2 className="font-display-lg text-display-lg text-primary-container mb-md">
            Project: Aether Flow
          </h2>
          <p className="font-body-md text-body-md mb-lg leading-relaxed text-on-surface-variant">
            The deployment of Aether Flow involved re-engineering the latency
            pipelines for the world's largest synthetic intelligence exchange.
            By implementing the Neon Protocol's sub-atomic packet routing, we
            achieved near-zero transactional friction.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
            <div className="p-base border-l-2 border-primary-container bg-surface-container-low">
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-xs">
                EFFICIENCY
              </div>
              <div className="font-display-lg text-headline-md text-primary-container">
                +42%
              </div>
            </div>
            <div className="p-base border-l-2 border-primary-container bg-surface-container-low">
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-xs">
                LATENCY
              </div>
              <div className="font-display-lg text-headline-md text-primary-container">
                -180ms
              </div>
            </div>
            <div className="p-base border-l-2 border-secondary bg-surface-container-low">
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-xs">
                UPTIME
              </div>
              <div className="font-display-lg text-headline-md text-secondary">
                99.999%
              </div>
            </div>
            <div className="p-base border-l-2 border-secondary bg-surface-container-low">
              <div className="font-label-caps text-label-caps text-on-surface-variant mb-xs">
                SECURITY
              </div>
              <div className="font-display-lg text-headline-md text-secondary">
                S-TIER
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-gutter">
        <div className="glass-panel rounded-xl p-md flex-1">
          <h3 className="font-headline-md text-headline-md mb-md flex items-center gap-base">
            <span className="material-symbols-outlined text-primary-container">terminal</span>
            Technical Specs
          </h3>
          <div className="space-y-md font-code-sm text-code-sm text-on-surface-variant">
            <div className="flex justify-between border-b border-white/5 pb-xs">
              <span>Core Engine:</span>
              <span className="text-primary-container">Neon-V8-Hydra</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-xs">
              <span>Protocol:</span>
              <span className="text-primary-container">UDP/Quantum</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-xs">
              <span>Encryption:</span>
              <span className="text-primary-container">Post-Quantum AES</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-xs">
              <span>Bandwidth:</span>
              <span className="text-primary-container">1.2 PB/s</span>
            </div>
          </div>
          <div className="mt-lg hazard-stripe h-12 w-full flex items-center justify-center">
            <span className="font-label-caps text-label-caps text-primary-container font-bold px-base bg-surface-dim">
              SYSTEM STABLE
            </span>
          </div>
        </div>
        <div className="glass-panel rounded-xl p-md flex flex-col justify-center items-center text-center gap-md border-primary-container/20 group">
          <div className="w-16 h-16 rounded-full border border-primary-container flex items-center justify-center group-hover:bg-primary-container/20 transition-all">
            <span className="material-symbols-outlined text-3xl text-primary-container">description</span>
          </div>
          <div>
            <h4 className="font-headline-md text-headline-md">Case PDF</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Download full technical audit
            </p>
          </div>
          <button className="w-full py-base font-label-caps text-label-caps border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary transition-all">
            ACCESS DECLASSIFIED FILE
          </button>
        </div>
      </div>
    </section>
  );
}
