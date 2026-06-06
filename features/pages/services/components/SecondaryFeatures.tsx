'use client';

export function SecondaryFeatures() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-16 px-8 md:px-32 max-w-screen-2xl mx-auto">
      <div className="flex flex-col gap-6">
        <div className="text-primary-container font-code-sm text-code-sm tracking-widest">[ 01 ]</div>
        <h4 className="font-headline-md text-headline-md">Adaptive Latency</h4>
        <p className="text-on-surface-variant">Our protocols automatically route data through the shortest geometric path in our fiber network.</p>
      </div>
      <div className="flex flex-col gap-6">
        <div className="text-primary-container font-code-sm text-code-sm tracking-widest">[ 02 ]</div>
        <h4 className="font-headline-md text-headline-md">Neural Scaling</h4>
        <p className="text-on-surface-variant">Compute power fluctuates dynamically based on your model's inference demands in real-time.</p>
      </div>
      <div className="flex flex-col gap-6">
        <div className="text-primary-container font-code-sm text-code-sm tracking-widest">[ 03 ]</div>
        <h4 className="font-headline-md text-headline-md">Binary Integrity</h4>
        <p className="text-on-surface-variant">Every byte is validated against our blockchain-based ledger to prevent data poisoning.</p>
      </div>
    </section>
  );
}
