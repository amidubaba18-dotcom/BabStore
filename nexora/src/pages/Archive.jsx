import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductGrid from '../components/ui/ProductGrid';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const categories = ['ALL', 'GAMEPADS', 'KEYBOARDS', 'AUDIO', 'EARBUDS', 'HEADSETS', 'CONSOLES', 'HEADPHONES', 'MICE', 'VISION', 'LIFESTYLE'];
const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low'];

const Archive = ({ showHeader = true, featuredOnly = false }) => {
    const [active, setActive] = useState('ALL');
    const [search, setSearch] = useState('');
    const [sortOption, setSortOption] = useState('Featured');
    const navigate = useNavigate();
    const { addItem } = useCart();

    const filtered = useMemo(() => {
        let result = products;

        if (featuredOnly) {
            result = result.filter((product) => product.featured);
        } else if (active !== 'ALL') {
            result = result.filter(
                (product) => product.category === active || (active === 'AUDIO' && product.category === 'HEADPHONES')
            );
        }

        if (search.trim()) {
            const term = search.trim().toLowerCase();
            result = result.filter(
                (product) =>
                    product.name.toLowerCase().includes(term) ||
                    product.shortDescription.toLowerCase().includes(term)
            );
        }

        if (sortOption === 'Price: Low to High') {
            result = [...result].sort((a, b) => a.price - b.price);
        } else if (sortOption === 'Price: High to Low') {
            result = [...result].sort((a, b) => b.price - a.price);
        } else {
            result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
        }

        return result;
    }, [active, featuredOnly, search, sortOption]);

    const handleAddToCart = (product, event) => {
        event?.stopPropagation();
        addItem(product, 1);
    };

    const handleSelectProduct = (product) => {
        navigate(`/product/${product.id}`);
    };

    return (
        <section className="bg-white py-16 md:py-24 px-4 md:px-12 font-sans min-h-screen">
            <div className="max-w-7xl mx-auto">
                {showHeader && (
                    <div className="mb-10 md:mb-16">
                        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                            <div className="max-w-3xl">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-[0.5em] mb-3 font-semibold">
                                    Shop
                                </p>
                                <h2 className="text-4xl md:text-6xl font-black text-zinc-900 mb-4 uppercase tracking-tight leading-tight">
                                    Explore the collection designed for fast checkout.
                                </h2>
                                <p className="text-sm md:text-base text-zinc-500 max-w-2xl leading-relaxed">
                                    Discover best-selling picks, filter by category, and add premium gear to your cart instantly.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full sm:w-auto">
                                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3">
                                    <input
                                        value={search}
                                        onChange={(event) => setSearch(event.target.value)}
                                        placeholder="Search gear, keyboards, headsets..."
                                        className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
                                    />
                                </div>
                                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3">
                                    <select
                                        value={sortOption}
                                        onChange={(event) => setSortOption(event.target.value)}
                                        className="w-full bg-transparent text-sm text-zinc-900 outline-none"
                                    >
                                        {sortOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActive(category)}
                                    className={`px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] rounded-full transition-all duration-300 ${active === category
                                        ? 'bg-zinc-900 text-white shadow-lg'
                                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <ProductGrid
                    products={filtered}
                    onSelect={handleSelectProduct}
                    onAddToCart={handleAddToCart}
                />

                {filtered.length === 0 && (
                    <div className="py-24 text-center border-2 border-dashed border-zinc-200 rounded-[1.75rem] mt-10 bg-zinc-50">
                        <p className="text-zinc-500 uppercase text-xs font-bold tracking-[0.3em]">
                            No Products Found
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Archive;
