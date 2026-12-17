import type { Product } from "../types/Product";

interface Props {
    product: Product;
    onAddToCart: (product: Product) => void;
}

function ProductCard({ product, onAddToCart}: Props) {
    return(
        <div>
            <div className="card">
                <h3>{product.name}</h3>
                <p>Price: ₹{product.price}</p>
                <p>category: {product.category}</p>
                <button onClick={() => onAddToCart(product)}>
                    Add To Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;