'use client';

import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="glass-card p-8">
        <h2 className="font-headline-md text-headline-md text-primary mb-6">Protocol Submission</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">OPERATIVE NAME</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border-b-2 border-outline-variant focus:border-primary-container outline-none px-4 py-3 text-on-surface transition-all"
                placeholder="Enter identifier..."
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">COMMUNICATION CHANNEL</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/5 border-b-2 border-outline-variant focus:border-primary-container outline-none px-4 py-3 text-on-surface transition-all"
                placeholder="Enter email address..."
              />
            </div>
          </div>
          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">ORGANIZATION (OPTIONAL)</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full bg-white/5 border-b-2 border-outline-variant focus:border-primary-container outline-none px-4 py-3 text-on-surface transition-all"
              placeholder="Enter organization name..."
            />
          </div>
          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant block mb-2">TRANSMISSION CONTENT</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              className="w-full bg-white/5 border-b-2 border-outline-variant focus:border-primary-container outline-none px-4 py-3 text-on-surface transition-all resize-none"
              placeholder="Enter your message..."
            />
          </div>
          <button
            type="submit"
            className="bg-primary-container text-on-primary px-8 py-4 font-label-caps text-label-caps hover:shadow-[0_0_20px_rgba(0,242,255,0.8)] transition-all"
          >
            TRANSMIT PROTOCOL
          </button>
        </form>
      </div>
    </section>
  );
}
