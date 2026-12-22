import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import ProductGrid from './ProductGrid';

const FeaturedCollection = () => {
    const navigate = useNavigate();
    const { addItem } = useCart();
    const featuredProducts = products.filter((product) => product.featured);
    const secondaryFeatured = featuredProducts.slice(4, 9);
    const featuredSelection = secondaryFeatured.length > 0
        ? secondaryFeatured
        : featuredProducts.slice(0, 5);

    const handleSelectProduct = (product) => {
        navigate(`/product/${product.id}`);
    };

    const handleAddToCart = (product, event) => {
        event?.stopPropagation();
        addItem(product, 1);
    };

    return (
        <section className="bg-white px-4 pb-20 md:px-12">
            <div className="max-w-7xl mx-auto border-t border-zinc-200 pt-16">
                <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-3xl">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.45em] text-zinc-500">
                            Featured edit
                        </p>
                        <h2 className="text-4xl font-black uppercase tracking-tight leading-tight text-zinc-950 md:text-5xl">
                            A broader white-card edit for the rest of the homepage.
                        </h2>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
                            Same product language as the top picks, but with a calmer editorial presentation and a slightly wider mix of categories.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate('/shop')}
                        className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-6 text-xs font-bold uppercase tracking-[0.35em] text-white transition hover:bg-cyan-500"
                    >
                        Shop featured
                    </button>
                </div>

                <ProductGrid
                    products={featuredSelection}
                    onSelect={handleSelectProduct}
                    onAddToCart={handleAddToCart}
                    cardProps={{
                        badgeLabel: 'Featured',
                        badgeTone: 'graphite',
                    }}
                />
            </div>
        </section>
    );
};

export default FeaturedCollection;
