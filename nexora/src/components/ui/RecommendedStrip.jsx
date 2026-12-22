import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import ProductGrid from './ProductGrid';

const RecommendedStrip = () => {
    const navigate = useNavigate();
    const { addItem } = useCart();
    const featuredProducts = products.filter((product) => product.featured);
    const recommended = featuredProducts.slice(0, 4);

    const handleSelectProduct = (product) => {
        navigate(`/product/${product.id}`);
    };

    const handleAddToCart = (product, event) => {
        event?.stopPropagation();
        addItem(product, 1);
    };

    return (
        <section className="bg-white py-16 px-4 md:px-12">
            <div className="max-w-7xl mx-auto rounded-[2.5rem] border border-cyan-100 bg-[linear-gradient(180deg,#f7fdff_0%,#ffffff_100%)] p-6 shadow-[0_20px_60px_rgba(34,211,238,0.08)] md:p-8">
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-3xl">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.45em] text-cyan-600">
                            Top picks
                        </p>
                        <h2 className="text-4xl font-black uppercase tracking-tight leading-tight text-zinc-950 md:text-5xl">
                            The standout gear we would put in front first.
                        </h2>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
                            A tighter hero lineup with the strongest shapes, cleanest finishes, and fastest entry points into the collection.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/shop')}
                        className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-xs font-bold uppercase tracking-[0.35em] text-zinc-900 transition hover:border-cyan-400 hover:text-cyan-700"
                    >
                        Browse full collection
                    </button>
                </div>

                <ProductGrid
                    products={recommended}
                    onSelect={handleSelectProduct}
                    onAddToCart={handleAddToCart}
                    cardProps={{
                        badgeLabel: 'Top pick',
                        badgeTone: 'cyan',
                    }}
                />
            </div>
        </section>
    );
};

export default RecommendedStrip;
