import React from 'react';

const PhilosophyPage = () => {
    const values = [
        {
            number: '01',
            title: 'Curated for Purchase',
            desc: "Every product at Babstore earned its place. We don't list everything — we showcase only the hardware that deserves a spot in your cart."
        },
        {
            number: '02',
            title: 'Buy with Confidence',
            desc: "Clear product details and curated options mean you can compare gear fast and decide with certainty."
        },
        {
            number: '03',
            title: 'Tools over Trends',
            desc: "The best peripherals are built to perform. We focus on durability, precision, and quality rather than noise."
        },
        {
            number: '04',
            title: 'Built for the Enthusiast',
            desc: "Babstore is for people who care deeply about what they use. If you're reading specs before a purchase, this store was made for you."
        },
    ];

    return (
        <div className="bg-white text-black min-h-screen font-sans antialiased">

            {/* Hero */}
            <section className="pt-32 pb-16 px-6 md:px-12 max-w-5xl mx-auto">
                <span className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.5em] block mb-4">
                    Our Philosophy
                </span>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Not a store. <br />
                    <span className="text-zinc-300">A standard.</span>
                </h1>
                <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-2xl font-medium">
                    Babstore is a premium hardware shop where you can explore the
                    world's most deliberate gear in detail — specifications, engineering,
                    and design — so you can buy smarter.
                </p>
            </section>

            <div className="border-t border-gray-100" />

            {/* Values */}
            <section className="py-16 px-6 md:px-12 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {values.map((v) => (
                        <div key={v.number} className="group space-y-3">
                            <span className="text-xs font-black text-zinc-300 tracking-[0.4em]">{v.number}</span>
                            <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-cyan-500 transition-colors duration-300">
                                {v.title}
                            </h3>
                            <p className="text-zinc-500 text-base leading-relaxed font-medium">
                                {v.desc}
                            </p>
                            <div className="w-8 h-px bg-gray-200 group-hover:w-full group-hover:bg-cyan-500 transition-all duration-500" />
                        </div>
                    ))}
                </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Manifesto */}
            <section className="py-16 px-6 md:px-12 max-w-3xl mx-auto text-center">
                <p className="text-zinc-700 text-xl md:text-3xl font-semibold leading-relaxed tracking-tight">
                    "We believe the gap between a good purchase and a great one
                    is knowledge. Babstore closes that gap."
                </p>
                <span className="block mt-6 text-xs font-bold uppercase tracking-[0.4em] text-zinc-300">
                    — The Babstore Principle
                </span>
            </section>

        </div>
    );
};

export default PhilosophyPage;