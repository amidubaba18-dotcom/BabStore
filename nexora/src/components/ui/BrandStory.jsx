import React from 'react';

const BrandStory = () => {
  const stats = [
    { value: '24+', label: 'Curated Pieces' },
    { value: '6', label: 'Categories' },
    { value: '100%', label: 'Handpicked' },
  ];

  return (
    // FIX: removed `text-white` from the section — this was white text on a
    // #ffffff background. Child elements used explicit zinc colors so nothing
    // was visibly broken today, but any new text added here would be invisible.
    <section className="bg-[#ffffff] py-24 px-6 md:px-12 border-t border-black/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left — Story */}
        <div className="space-y-8">
          <span className="text-cyan-400 text-[9px] font-bold uppercase tracking-[0.4em]">
            About the Store
          </span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none text-black">
            Premium hardware. <br />
            <span className="text-zinc-400">Ready to buy.</span>
          </h2>
          <p className="text-zinc-700 text-sm leading-relaxed max-w-md">
            Babstore brings together the world's most deliberate hardware in a
            premium shopping experience. Each product is chosen for performance,
            build quality, and design.
          </p>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
            Shop confidently with handpicked selections, clear specs, and seamless
            access to checkout.
          </p>
        </div>

        {/* Right — Stats */}
        <div className="grid grid-cols-3 gap-px bg-black/5 rounded-2xl overflow-hidden">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#0c0c0e] p-8 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black tracking-tighter text-white mb-2">
                {stat.value}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BrandStory;