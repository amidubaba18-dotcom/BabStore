import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const links = [
        { label: 'Home', path: '/' },
        { label: 'Shop', path: '/shop' },
        { label: 'About', path: '/philosophy' },
        { label: 'Contact', path: '/contact' },
    ];

    const handleNavigate = (path) => {
        navigate(path);
    };

    return (
        <footer className="bg-[#0c0c0e] border-t border-white/5 text-white">
            <div className="max-w-screen-xl mx-auto px-6 py-14 md:py-16">

                {/* TOP */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-12 md:mb-16">

                    {/* LOGO */}
                    <div
                        onClick={() => handleNavigate('/')}
                        className="text-2xl font-black tracking-tight cursor-pointer"
                    >
                        BAB<span className="text-cyan-400">STORE</span>
                    </div>

                    {/* NAV LINKS */}
                    <nav className="flex flex-wrap gap-6 md:gap-8 justify-start md:justify-center">
                        {links.map((link) => (
                            <button
                                key={link.path}
                                onClick={() => handleNavigate(link.path)}
                                className={`text-[11px] font-bold uppercase tracking-[0.25em] transition-colors ${location.pathname === link.path
                                    ? 'text-white'
                                    : 'text-zinc-500 hover:text-white'
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* SOCIAL */}
                    <div className="flex items-center gap-5">
                        <a href="#" className="text-zinc-500 hover:text-blue-500 transition-colors">
                            <span className="text-sm">Twitter</span>
                        </a>
                        <a href="#" className="text-zinc-500 hover:text-indigo-400 transition-colors">
                            <span className="text-sm">Discord</span>
                        </a>
                        <a href="#" className="text-zinc-500 hover:text-white transition-colors">
                            <span className="text-sm">GitHub</span>
                        </a>
                    </div>

                </div>

                {/* DIVIDER */}
                <div className="border-t border-white/5 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* LEFT */}
                    <div className="text-center md:text-left">
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                            © 2026 Babstore.
                        </p>
                        <p className="text-[9px] text-zinc-600 tracking-[0.15em] uppercase">
                            Premium gear, ready in your cart.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="flex gap-6 md:gap-8 flex-wrap justify-center">
                        <button className="text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest transition-colors">
                            Privacy
                        </button>
                        <button className="text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest transition-colors">
                            Terms
                        </button>
                        <button className="text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest transition-colors">
                            Cookies
                        </button>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;