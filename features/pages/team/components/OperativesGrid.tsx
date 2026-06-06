'use client';

export function OperativesGrid() {
  const operatives = [
    {
      id: 'PX-001-ALPHA',
      name: 'Vance Sterling',
      role: 'CHIEF ARCHITECT',
      description: 'Specializing in hyper-scale protocol orchestration and neural security layers.',
      status: 'ACTIVE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXHxocYF9mSlW-mo8LWAeLSf0tA098eWhSHGA4fJ9XjdXAaJ9SqX-aX3QqDooYieU1T6SvXJU-uEoXozjvtxLZesHvwfilVn2yOgqxXTZHU3omjKKgv8jKbvWTynMe9DRfSy269YCl9HVf4Qq2L6oEuArCehTS3cTMT8SMbzwaOMiG_PlChAj_UQnFHw-Yt46-HeEn2RPV-6hhDd06blkDtAMfnp57HKJm-U60mfyJsq-3qoDrXPXN5Srim1ZJITG5FkC6HqpFXsLN',
      stats: [
        { label: 'UPTIME', value: '99.998%' },
        { label: 'LATENCY', value: '1.2ms' }
      ]
    },
    {
      id: 'PX-042-SIGMA',
      name: 'Elena V0',
      role: 'DATA COMMANDER',
      description: 'Leading the predictive analytics wing and multi-chain data synchronization protocols.',
      status: 'SYNCING',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDv7JD7yYKmHS9RLzyqydLR4rpbMy7PoXqUVEbwvlrj3zZsNUqYqlSTl_gmPrCCfFe5SAkZNnI2m_Oxf6PAssEStM659-n9uPy-UKpAPT7SHrruejBezzro8-o6mFIVJ_JE0_XIZsu3F2LP4yodriHkeWK-BjK0ugK5-3LXrxuIhBeWU8qgiYbVFUBpB_z8nZvSdb5YYn7cjNm6NlNdr4jrszAFG5wFozhQkzRyskO_VHge2FY2sbCv3cTG5Rar0kpw1Hyn6H2V9R7',
      stats: [
        { label: 'THROUGHPUT', value: '4.2 PB/s' },
        { label: 'ENTROPY', value: 'MINIMAL' }
      ]
    },
    {
      id: 'PX-777-KINETIC',
      name: 'Kaelen Voss',
      role: 'NETWORK DEFENDER',
      description: 'Managing active threat mitigation and hardened infrastructure encryption cycles.',
      status: 'ACTIVE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRi_jixdiSPzPxiclgwhMtcWxyVGuMn_3UHrWufpRh-7bUByLJXCreWyIyRxQnPFsTLwe8hpkRx-Iq0TcPZm0p2_WmGlENQu72sAt3DQLxUeBl1awB_MWIE1lRJcbOMEi1oSDDqAWnqCYbHPm-LSMIE-xBBNyU2t-dIoiQe71BZA_yu1a6NouV-wGvTXTEcTsPvrnY_QQ54sYRhwN0vw0Im1zhzO2TvnzGFH4c8NUONQZsJcm1sDnPUJrwn_szAzDWum0DAu1S1Yaq',
      stats: [
        { label: 'THREATS', value: 'ZERO' },
        { label: 'ENCRYPTION', value: 'RSA-8192' }
      ]
    }
  ];

  return (
    <section className="px-8 md:px-32 pb-16 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {operatives.map((operative) => (
          <div key={operative.id} className="operative-card glass-card p-6 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col">
                <span className="font-label-caps text-label-caps text-primary-container mb-2">OPERATIVE_ID</span>
                <span className="font-code-sm text-code-sm text-on-surface/60">#{operative.id}</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-container/10 px-3 py-2 border border-primary-container/20">
                <div className="w-2 h-2 rounded-full bg-primary-container status-pulse"></div>
                <span className="font-label-caps text-label-caps text-primary-container">{operative.status}</span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center py-6">
              <div className="relative mb-6">
                <div className="portrait-ring absolute -inset-4 border-2 border-dashed border-primary-container/30 rounded-full"></div>
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-primary-container shadow-[0_0_15px_rgba(0,242,255,0.3)]">
                  <img
                    alt={operative.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={operative.image}
                  />
                </div>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary-container mb-2">{operative.name}</h3>
              <p className="font-label-caps text-label-caps text-secondary mb-6 tracking-widest">{operative.role}</p>
              <p className="font-body-md text-on-surface-variant px-4">{operative.description}</p>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-2">
              {operative.stats.map((stat, idx) => (
                <div key={idx} className="bg-white/5 p-3">
                  <span className="font-label-caps text-[10px] text-on-surface/40 block">{stat.label}</span>
                  <span className="font-code-sm text-code-sm text-primary-container">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
