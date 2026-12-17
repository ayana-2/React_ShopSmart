import type { Product } from "../types/Product";

function CartSummary({ cart }: { cart: Product[] }) {
    const total = cart.reduce((sum, product) => sum + product.price, 0);

    return(
        <div>
            <div className="cart-summary">
                <h3>Cart Summary</h3>
                <p>Total Amount: ₹{total}</p>
            </div>
        </div>
    )
}
export default CartSummary;