'use client';

export function NodeLocations() {
  const locations = [
    { city: 'New York', country: 'USA', status: 'operational' },
    { city: 'London', country: 'UK', status: 'operational' },
    { city: 'Tokyo', country: 'Japan', status: 'operational' },
    { city: 'Singapore', country: 'Singapore', status: 'operational' },
    { city: 'Frankfurt', country: 'Germany', status: 'operational' },
    { city: 'Sydney', country: 'Australia', status: 'maintenance' }
  ];

  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <h2 className="font-headline-md text-headline-md text-primary mb-8">Physical Node Locations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {locations.map((location, idx) => (
          <div key={idx} className="glass-card p-4 flex items-center gap-4">
            <div className={`w-2 h-2 rounded-full ${location.status === 'operational' ? 'bg-primary-container shadow-[0_0_5px_#00f2ff]' : 'bg-secondary animate-pulse'}`}></div>
            <div>
              <div className="font-headline-md text-headline-md text-primary">{location.city}</div>
              <div className="font-code-sm text-code-sm text-on-surface-variant">{location.country}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
