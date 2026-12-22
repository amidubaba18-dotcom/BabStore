import ProductCard from './ProductCard';

const ProductGrid = ({ products, onSelect, onAddToCart, cardProps }) => {
    return (
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 xl:gap-5 2xl:grid-cols-5 2xl:gap-6">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelect}
                    onAddToCart={onAddToCart}
                    {...cardProps}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
