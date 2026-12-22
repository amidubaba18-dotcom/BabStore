import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem, items } = useCart();
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);
    const productId = Number.parseInt(id, 10);
    const product = useMemo(
        () => products.find((item) => item.id === productId) ?? null,
        [productId]
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [productId]);

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
    };

    const handleTouchMove = (event) => {
        touchEndX.current = event.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        if (touchStartX.current - touchEndX.current < -100) {
            navigate(-1);
        }

        touchStartX.current = 0;
        touchEndX.current = 0;
    };

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 gap-4">
                <p className="text-zinc-500 uppercase text-xs tracking-widest font-medium">
                    Product not found
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="text-sm font-semibold border-b border-zinc-900 pb-1"
                >
                    Return to Shop
                </button>
            </div>
        );
    }

    return (
        <ProductDetailsContent
            key={product.id}
            product={product}
            navigate={navigate}
            addItem={addItem}
            items={items}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        />
    );
}

function ProductDetailsContent({
    product,
    navigate,
    addItem,
    items,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
}) {
    const [activeImage, setActiveImage] = useState(0);
    const baseImages = product.gallery?.length ? product.gallery : [product.image];
    const images = [...baseImages].filter(Boolean);
    const inCart = items.some((item) => item.id === product.id);

    const handleAddToCart = () => {
        addItem(product, 1);
    };

    return (
        <div
            className="bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white pb-20"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8">
                <button
                    onClick={() => navigate(-1)}
                    className="group flex items-center text-xs font-semibold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                    <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">&lt;</span>
                    Back
                </button>
            </div>

            <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 md:py-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                <div className="flex flex-col gap-4">
                    <div className="bg-zinc-50 rounded-[2rem] p-6 md:p-10 flex items-center justify-center h-[400px] md:h-[620px] overflow-hidden shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
                        <img
                            src={images[activeImage]}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain transition-transform duration-700 hover:scale-[1.02]"
                        />
                    </div>

                    {images.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                            {images.map((image, index) => (
                                <button
                                    key={`${product.id}-${index}`}
                                    onClick={() => setActiveImage(index)}
                                    className={`relative flex-shrink-0 h-16 w-16 md:h-20 md:w-20 rounded-3xl overflow-hidden transition-all duration-300 ${activeImage === index
                                        ? 'ring-2 ring-cyan-500 ring-offset-2 opacity-100'
                                        : 'opacity-60 hover:opacity-100 border border-zinc-200'
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} thumbnail ${index + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-col justify-center gap-8 lg:py-6">
                    <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-6 md:p-8 shadow-sm">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-500 font-bold mb-3">
                            {product.category}
                        </p>
                        <h1 className="text-4xl md:text-5xl xl:text-6xl font-black tracking-tight leading-none mb-5 text-zinc-900">
                            {product.name}
                        </h1>
                        <p className="text-zinc-500 text-base md:text-lg leading-relaxed mb-6">
                            {product.shortDescription}
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <span className="text-3xl font-black text-zinc-900">
                                ${product.price.toFixed(2)}
                            </span>
                            <span className="rounded-full bg-black px-4 py-2 text-[10px] uppercase tracking-[0.35em] font-bold text-white">
                                Premium selection
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <button
                            onClick={handleAddToCart}
                            className="rounded-full bg-zinc-900 px-10 py-4 text-[11px] uppercase font-bold tracking-[0.3em] text-white transition hover:bg-cyan-500 active:scale-[0.98]"
                        >
                            {inCart ? 'Add Another' : 'Add to Cart'}
                        </button>
                        <button
                            onClick={() => navigate('/cart')}
                            className="rounded-full border border-zinc-200 bg-white px-10 py-4 text-[11px] uppercase font-bold tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-100 active:scale-[0.98]"
                        >
                            View Cart
                        </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-5 shadow-sm">
                            <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500 font-semibold mb-2">
                                Fast shipping
                            </p>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Ships in 24 hours, with premium packaging and delivery tracking.
                            </p>
                        </div>
                        <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-5 shadow-sm">
                            <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500 font-semibold mb-2">
                                Secure checkout
                            </p>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Encrypted payments and buyer protection on every order.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {product.fullDescription && (
                <section className="max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
                    <div className="mx-auto mb-8 h-px w-16 bg-zinc-200" />
                    <p className="text-2xl md:text-3xl font-medium text-zinc-800 leading-relaxed tracking-tight">
                        {product.fullDescription}
                    </p>
                </section>
            )}

            {images.length > 1 && (
                <section className="max-w-6xl mx-auto px-6 pb-20">
                    <div className="h-[300px] md:h-[500px] overflow-hidden rounded-[2rem] bg-zinc-100 shadow-lg shadow-zinc-200/40">
                        <img
                            src={images[1]}
                            alt={`${product.name} lifestyle view`}
                            className="h-full w-full object-cover"
                        />
                    </div>
                </section>
            )}

            {product.specs && Object.keys(product.specs).length > 0 && (
                <section className="bg-zinc-50 text-zinc-900 py-20 px-4 md:px-6 rounded-[2rem] max-w-[1440px] mx-auto mb-20">
                    <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-3 items-start">
                        <div>
                            <h3 className="text-2xl font-bold uppercase tracking-tight">
                                Specifications
                            </h3>
                            <p className="text-zinc-500 mt-2 text-sm leading-relaxed">
                                A precise breakdown of the hardware details that matter.
                            </p>
                        </div>
                        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} className="rounded-[1.75rem] border border-zinc-200 bg-white p-5 shadow-sm">
                                    <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-semibold mb-3">
                                        {key}
                                    </p>
                                    <p className="text-lg font-medium text-zinc-900">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="text-center pt-10 border-t border-zinc-100 max-w-4xl mx-auto px-6">
                <p className="text-zinc-500 mb-6">Ready to take it home?</p>
                <button
                    onClick={() => navigate('/cart')}
                    className="text-lg font-semibold border-b-2 border-zinc-900 pb-1 hover:text-zinc-600 hover:border-zinc-600 transition-colors"
                >
                    Proceed to Cart &gt;
                </button>
            </section>
        </div>
    );
}

export default ProductDetails;
