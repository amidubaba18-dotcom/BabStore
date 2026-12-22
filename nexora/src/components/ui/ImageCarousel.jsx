import React, { useState, useEffect, useCallback } from 'react';

/**
 * IMAGE CAROUSEL COMPONENT
 * Features: Auto-play with progress bar, manual controls, and high-end technical typography.
 */
const ImageCarousel = () => {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const slides = [
        {
            id: 1,
            title: "XENON SERIES",
            subtitle: "Tactile Response / 0.5ms Latency",
            image: "https://images.unsplash.com/photo-1605902711622-cfb43c443ffb?auto=format&fit=crop&q=80&w=2000",
            tag: "FLAGSHIP"
        },
        {
            id: 2,
            title: "SONIC CORE",
            subtitle: "Planar Magnetic Audio / Studio Grade",
            image: "https://images.unsplash.com/photo-1618366712277-7c0338a013ad?auto=format&fit=crop&q=80&w=2000",
            tag: "NEW RELEASE"
        },
        {
            id: 3,
            title: "APEX CHASSIS",
            subtitle: "T6 Aluminum / Gasket Mount",
            image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=2000",
            tag: "LIMITED"
        }
    ];

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, [slides.length]);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        if (!isPaused) {
            const timer = setInterval(() => {
                nextSlide();
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [isPaused, nextSlide]);

    return (
        <section
            className="relative w-full h-[80vh] bg-black overflow-hidden group"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Slides Container */}
            <div
                className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="min-w-full h-full relative">
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        {/* Overlay Content */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-center px-6 md:px-24 space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="bg-cyan-500 text-black text-[8px] font-black px-2 py-1 uppercase tracking-[0.2em]">
                                    {slide.tag}
                                </span>
                                <div className="h-[1px] w-12 bg-white/20" />
                            </div>
                            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none text-white">
                                {slide.title}
                            </h2>
                            <p className="text-zinc-400 text-xs md:text-sm font-medium uppercase tracking-[0.3em] max-w-xl">
                                {slide.subtitle}
                            </p>
                            <div className="pt-6">
                                <button className="px-10 py-4 border border-white hover:bg-white hover:text-black transition-all text-[9px] font-black uppercase tracking-[0.4em]">
                                    Explore Node
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-12 right-6 md:right-12 flex items-center gap-4 z-30">
                <button
                    onClick={prevSlide}
                    className="w-12 h-12 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                >
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>
                <button
                    onClick={nextSlide}
                    className="w-12 h-12 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                >
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            </div>

            {/* Pagination & Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full flex items-end">
                {slides.map((_, idx) => (
                    <div
                        key={idx}
                        className="flex-grow h-1 bg-zinc-900 relative cursor-pointer overflow-hidden"
                        onClick={() => setCurrent(idx)}
                    >
                        {/* Active Progress Fill */}
                        <div
                            className={`absolute inset-0 bg-cyan-500 transition-all duration-[5000ms] linear ${current === idx && !isPaused ? 'translate-x-0' : '-translate-x-full'
                                }`}
                            style={{ transitionProperty: current === idx && !isPaused ? 'transform' : 'none' }}
                        />
                        {/* Instant fill if current matches index but paused/finished */}
                        {current === idx && isPaused && <div className="absolute inset-0 bg-cyan-500/50" />}
                    </div>
                ))}
            </div>

            {/* Slide Counter */}
            <div className="absolute top-12 right-6 md:right-12 text-[10px] font-black tracking-[0.5em] text-white/20">
                0{current + 1} / 0{slides.length}
            </div>
        </section>
    );
};

export default ImageCarousel;