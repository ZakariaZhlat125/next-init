'use client';

export function Footer() {
  return (
    <footer className="glass-panel border-t border-outline-variant mt-auto">
      <div className="max-w-7xl mx-auto px-10 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4 text-white">
          <div className="size-6 text-primary-container">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight font-headline-md">NexusSaaS</h2>
        </div>
        <div className="flex items-center gap-8 text-on-surface-variant text-sm font-medium">
          <a className="hover:text-primary-container transition-colors" href="#">Privacy</a>
          <a className="hover:text-primary-container transition-colors" href="#">Terms</a>
          <a className="hover:text-primary-container transition-colors" href="#">Status</a>
          <a className="hover:text-primary-container transition-colors" href="#">Contact</a>
        </div>
        <div className="flex gap-4">
          <a className="size-10 rounded-lg flex items-center justify-center border border-outline-variant hover:border-primary-container transition-all" href="#">
            <span className="material-symbols-outlined text-on-surface text-xl">share</span>
          </a>
          <a className="size-10 rounded-lg flex items-center justify-center border border-outline-variant hover:border-primary-container transition-all" href="#">
            <span className="material-symbols-outlined text-on-surface text-xl">terminal</span>
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-10 pb-6 text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-outline">
          © 2024 NexusSaaS Neon Protocol. All systems nominal.
        </p>
      </div>
    </footer>
  );
}
