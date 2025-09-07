import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function App() {
    return (
        <ThemeProvider>
            <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors">
                <Navbar cartCount={2} />
                <main className="pt-20 px-4">
                    <section
                        aria-label="Product grid"
                        className="grid gap-6 py-4"
                        style={{ gridTemplateColumns: 'repeat(1, minmax(0,1fr))' }}
                    >
                        <div className="hidden sm:grid md:hidden lg:hidden" />
                    </section>

                    <div className="grid gap-6 py-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {products.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>

                </main>
            </div>
        </ThemeProvider>
    );
}
