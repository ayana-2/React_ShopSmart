import { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartSummary from "./components/CartSummary";
import { products } from "./data/products";
import type { Product } from "./types/Product";
import { ThemeContext } from "./context/TheamContext";
import "./App.css";
import "./index.css"

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Product[]>([]);
  const { theme } = useContext(ThemeContext);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const onAddToCart = (product: Product) => {
    setCart((currentCart) => [...currentCart, product]);
  };

  return (
    <div className={`app${theme}`}>
      <Navbar cartCount={cart.length} />
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search products"
      />
      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      <CartSummary cart={cart} />
    </div>
  );
}

export default App;
      