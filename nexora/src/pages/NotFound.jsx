import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * NOT FOUND PAGE
 * A premium 404 error view featuring technical glitch aesthetics
 * and Babstore's industrial design language.
 */
const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-[#0c0c0e] flex items-center justify-center px-6 relative overflow-hidden font-sans antialiased text-white">
            {/* Technical Background Elements */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
            </div>

            <div className="relative z-10 text-center max-w-2xl">
                {/* Error Code with Glitch Effect */}
                <div className="relative inline-block">
                    <h1 className="text-[12rem] md:text-[16rem] font-black leading-none tracking-tighter text-white opacity-5 select-none">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
                            LOST<span className="text-cyan-500">.</span>
                        </h2>
                    </div>
                </div>

                {/* Technical readout */}
                <div className="mt-8 space-y-6">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-[1px] w-8 bg-cyan-500/30" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-cyan-500">
                            Error Protocol: SIG_NOT_FOUND
                        </span>
                        <div className="h-[1px] w-8 bg-cyan-500/30" />
                    </div>

                    <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
                        The requested coordinate does not exist within the current Babstore catalog.
                        The link may be broken or the asset has been decommissioned.
                    </p>

                    <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => navigate('/')}
                            className="w-full sm:w-auto px-10 py-4 bg-white text-black text-[11px] font-black uppercase tracking-[0.3em] hover:bg-cyan-500 transition-all duration-300"
                        >
                            Return Home
                        </button>
                        <button
                            onClick={() => navigate('/shop')}
                            className="w-full sm:w-auto px-10 py-4 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all duration-300"
                        >
                            Shop Collection
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default NotFound;