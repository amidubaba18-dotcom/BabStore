import { useNavigate } from 'react-router-dom';

const badgeToneClasses = {
    cyan: 'border border-cyan-200 bg-cyan-50 text-cyan-700',
    graphite: 'bg-zinc-900 text-white',
    stone: 'border border-zinc-200 bg-zinc-100 text-zinc-700',
};

const ProductCard = ({
    product,
    onSelect,
    onAddToCart,
    badgeLabel,
    badgeTone = 'stone',
    actionLabel = 'Add',
}) => {
    const navigate = useNavigate();

    const handleSelect = () => {
        if (onSelect) {
            onSelect(product);
            return;
        }

        navigate(`/product/${product.id}`);
    };

    const handleAdd = (event) => {
        event.stopPropagation();
        onAddToCart?.(product, event);
    };

    const resolvedBadgeLabel = badgeLabel ?? (product.featured ? 'Featured' : null);
    const resolvedBadgeTone = badgeToneClasses[badgeTone] ?? badgeToneClasses.stone;

    return (
        <div
            onClick={handleSelect}
            className="group flex h-full flex-col rounded-[1.5rem] border border-zinc-200 bg-white p-3 shadow-[0_10px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
        >
            <div className="cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] border border-zinc-100 bg-zinc-50 p-3 sm:p-4">
                    {resolvedBadgeLabel && (
                        <span
                            className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${resolvedBadgeTone}`}
                        >
                            {resolvedBadgeLabel}
                        </span>
                    )}
                    <div className="relative flex h-full items-center justify-center">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                        {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-2 min-h-[2.4rem] text-[15px] font-semibold tracking-tight text-zinc-900 leading-tight md:min-h-[2.8rem] md:text-[1.02rem]">
                        {product.name}
                    </h3>
                </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 px-1 pt-4">
                <div>
                    <p className="text-base font-semibold tracking-tight text-zinc-900 md:text-lg">
                        ${product.price.toFixed(2)}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-cyan-500 active:scale-[0.98] md:h-11 md:px-4"
                >
                    {actionLabel}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
