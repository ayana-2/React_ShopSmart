import { useContext } from "react";
import { ThemeContext } from "../context/TheamContext";

interface Props {
    cartCount: number;
}

function Navbar({ cartCount }: Props) {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className="nav">
            <nav className="navbar">
                <h1>ShopSmart</h1>
                <div>
                    <span>Cart: {cartCount}</span>
                    <button onClick={toggleTheme}>
                        {theme === "light" ? "Dark Theme" : "Light Theme"}
                    </button>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;