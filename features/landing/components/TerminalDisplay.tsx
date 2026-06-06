'use client';

export function TerminalDisplay() {
  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-linear-to-r from-primary-container to-secondary rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
      <div className="relative glass-panel rounded-xl overflow-hidden border border-white/10 flex flex-col aspect-video lg:aspect-square">
        <div className="bg-surface-container-highest/50 px-4 py-2 border-b border-white/5 flex items-center justify-between">
          <div className="flex gap-1.5">
            <div className="size-2.5 rounded-full bg-red-500/50" />
            <div className="size-2.5 rounded-full bg-yellow-500/50" />
            <div className="size-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-label-caps text-on-surface-variant">nexus_terminal_v4.exe</span>
          <span className="material-symbols-outlined text-sm text-outline">settings</span>
        </div>

        <div className="flex-1 p-6 font-code-sm text-primary-container/80 terminal-scroll overflow-y-auto space-y-4">
          <div className="space-y-1">
            <p className="text-secondary"># Initializing Neural Cluster...</p>
            <p>&gt; System status: OPTIMAL</p>
            <p>&gt; Encryption: QUANTUM_LEVEL_7</p>
            <p>&gt; Node connection: SYDNEY_UPLINK_STABLE</p>
          </div>

          <div className="w-full h-48 bg-surface-container-lowest rounded-lg border border-primary-container/20 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-40 bg-center bg-cover"
              data-alt="A detailed 3D visualization of a complex neural network cluster, glowing with vibrant cyan and purple neon light filaments connecting nodes in a dark void, with data telemetry overlays and a high-tech holographic aesthetic."
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD6rhT3GYQFJOP60cPI3-5q0ywfbq6NDk9uFp9s8_zvXpc5hHKiVbPSkjSf6VZJwQJVy-LjcgfIZyQCy1cZjjdlntMcznZZjmI34NxLmwJEPO7AjMxyiLgzlww9MQe3z5VFIMrWSebgAuJ-tlWCxshvXwsSWSXQQh-ZMM6Y1cHRIUZUg3S6jfKw7AJU7Y0jQFL4fcHIYV6M66341BYzKNPpVOEfXxBhTXyjipvGjQIXsFT5yOPwVPKJsEPJ0XfCre4dTFs0fhVJw3NKQ9-")',
              }}
            />
            <div className="absolute bottom-2 left-2 flex gap-1 items-end h-8">
              <div className="w-1 bg-primary-container/60 h-4 animate-pulse" />
              <div className="w-1 bg-primary-container/60 h-6" />
              <div className="w-1 bg-primary-container/60 h-3 animate-pulse" />
              <div className="w-1 bg-primary-container/60 h-5" />
              <div className="w-1 bg-primary-container/60 h-7 animate-pulse delay-75" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-white/5 rounded border border-white/10">
              <p className="text-[10px] uppercase text-outline">Memory Heap</p>
              <p className="text-lg font-bold text-on-surface">4.82 TB</p>
            </div>
            <div className="p-3 bg-white/5 rounded border border-white/10">
              <p className="text-[10px] uppercase text-outline">Thread Count</p>
              <p className="text-lg font-bold text-on-surface">16,384</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
