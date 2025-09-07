import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import styles from "./App.module.css";

export default function App() {
    return (
        <ThemeProvider>
            <div className={styles.app}>
                <Navbar cartCount={2} />
                <main className={styles.main}>
                    <section className={styles.grid} aria-label="Product grid">
                        {products.map(p => (
                            <ProductCard product={p} key={p.id} />
                        ))}
                    </section>
                </main>
            </div>
        </ThemeProvider>
    );
}
