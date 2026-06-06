'use client';

export function GlobalDeployment() {
  return (
    <section className="w-full bg-surface-container-lowest/50 py-20 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 10% 20%, #00dbe7 0%, transparent 40%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden glass-panel border border-white/5 aspect-video" data-location="San Francisco">
          <div className="absolute inset-0 grayscale contrast-125 opacity-40 mix-blend-overlay">
            <img
              className="w-full h-full object-cover"
              data-alt="A stylized digital map of a futuristic city with glowing neon blue traffic flows and purple data nodes highlighting server locations. The map has a high-tech military HUD overlay with coordinate grids and scanning circles, fitting a cyberpunk aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjYpj8OtwWuYCWQHtXnfRTDS7ZZbZfoAIfWiJoygsztBEzAOzxFCPILlMO6lcBs1L0m6J-QrEoUT0JTQG9qjo0pTvYzVHpYIr3-V8cHM2kLCwaRckGkgw1rH0fLX54U_2JmRASMUT_p81qYA_8PMljO2vDD6F1czvb1WilxjMuZfEAJWiaAz5dc48SGw2KwZ2BSNb92YEl2bskoaJxOV6OFPrZZ-x42n0tInmsICLnXLL17WpLfxMi4KlUYG7tHu2zZsYCSI2uuKZ_"
              alt="Futuristic digital map with glowing neon nodes and data overlays"
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary-container opacity-20 size-12" />
              <div className="size-6 rounded-full bg-primary-container neon-glow-cyan relative z-10" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-lg text-xs font-code-sm border border-white/10">
            COORD: 37.7749° N, 122.4194° W
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-on-surface font-headline-md leading-tight">Global Node Presence</h2>
          <p className="text-on-surface-variant font-body-lg">
            The Neon Protocol operates across 24 localized edge nodes, ensuring consistent performance for distributed neural networks regardless of geographic constraints.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-surface-container flex items-center gap-3 border border-outline-variant">
              <div className="size-2 rounded-full bg-green-400" />
              <span className="text-sm font-medium">EMEA Cluster Active</span>
            </div>
            <div className="p-4 rounded-lg bg-surface-container flex items-center gap-3 border border-outline-variant">
              <div className="size-2 rounded-full bg-green-400" />
              <span className="text-sm font-medium">APAC Grid Stable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
