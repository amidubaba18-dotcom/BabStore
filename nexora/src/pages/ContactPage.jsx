import React, { useState } from 'react';

// FIX: form now actually submits data.
// Using Formspree — free tier handles 50 submissions/month.
// Steps to activate:
//   1. Go to https://formspree.io and create a free account
//   2. Create a new form, copy your endpoint (looks like https://formspree.io/f/xxxxxxxx)
//   3. Replace the FORMSPREE_ENDPOINT value below with your real endpoint
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

const ContactPage = () => {
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                setStatus('success');
                setForm({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const socials = [
        {
            name: 'Twitter / X',
            handle: '@babstore',
            href: '#',
            icon: (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z" />
                </svg>
            )
        },
        {
            name: 'Discord',
            handle: 'babstore/community',
            href: '#',
            icon: (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z" />
                </svg>
            )
        },
        {
            name: 'GitHub',
            handle: 'babstore',
            href: '#',
            icon: (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clipRule="evenodd" />
                </svg>
            )
        },
    ];

    return (
        <div className="bg-white text-black min-h-screen font-sans antialiased">
            {/* Hero */}
            <section className="pt-32 pb-16 px-6 md:px-12 max-w-5xl mx-auto">
                <span className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.5em] block mb-4">
                    Get In Touch
                </span>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
                    Contact our <br />
                    <span className="text-zinc-300">support team.</span>
                </h1>
                <p className="text-zinc-600 text-base leading-relaxed max-w-xl font-medium">
                    Questions about a product or an order? Reach out and our team will
                    respond quickly with the details you need.
                </p>
            </section>

            <div className="border-t border-gray-100" />

            {/* Main content */}
            <section className="py-16 px-6 md:px-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Form */}
                <div>
                    {status === 'success' ? (
                        <div className="space-y-4 pt-4">
                            <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center">
                                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tight">Message Received.</h3>
                            <p className="text-zinc-500 text-base font-medium">
                                Thanks for reaching out. We'll review your suggestion and get back to you.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your name"
                                    className="w-full bg-transparent border-b border-gray-200 py-3 text-base text-black placeholder-zinc-300 focus:outline-none focus:border-cyan-500 transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                    className="w-full bg-transparent border-b border-gray-200 py-3 text-base text-black placeholder-zinc-300 focus:outline-none focus:border-cyan-500 transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">Message</label>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Tell us about the product or your idea..."
                                    className="w-full bg-transparent border-b border-gray-200 py-3 text-base text-black placeholder-zinc-300 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                />
                            </div>

                            {/* FIX: error state feedback so users know if something went wrong */}
                            {status === 'error' && (
                                <p className="text-red-500 text-xs font-medium">
                                    Something went wrong. Please try again or email us directly.
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="px-10 py-4 bg-black text-white text-xs font-black uppercase tracking-[0.4em] hover:bg-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'sending' ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    )}
                </div>

                {/* Right side */}
                <div className="space-y-10">
                    <div className="space-y-2">
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-zinc-400">Direct</span>
                        <p className="text-base font-bold text-black">hello@babstore.com</p>
                    </div>

                    <div className="w-full h-px bg-gray-100" />

                    <div className="space-y-5">
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-zinc-400">Socials</span>
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-zinc-400 group-hover:border-cyan-500 group-hover:text-cyan-500 transition-all">
                                    {s.icon}
                                </div>
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-widest text-black group-hover:text-cyan-500 transition-colors">{s.name}</p>
                                    <p className="text-xs text-zinc-400">{s.handle}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div className="w-full h-px bg-gray-100" />

                    <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                        Babstore is independently operated. We are not affiliated with
                        every brand listed, and product details are provided for reference.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;