import { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

function AppContent() {
    const { darkMode } = useContext(ThemeContext);

    return (
        <div data-theme={darkMode ? "dark" : "light"}>
            <Navbar cartCount={2} />
            <main>
                <div className="product-grid">
                    {products.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </main>
        </div>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}
