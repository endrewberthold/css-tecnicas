import { useState, useEffect } from "react";
import Button from "./Button";
import Skeleton from "./Skeleton";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 900); // simulate fetch
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <div className={styles.wrapper}><Skeleton /></div>;
    }

    return (
        <article className={styles.card} tabIndex="0" aria-labelledby={`title-${product.id}`}>
            <img className={styles.image} src={product.image} alt={product.title} loading="lazy" />

            <div className={styles.content}>
                <h3 id={`title-${product.id}`} className={styles.title}>{product.title}</h3>
                <p className={styles.price}>${product.price.toFixed(2)}</p>
                <p className={styles.rating} aria-label={`${product.rating} out of 5`}>{'★'.repeat(product.rating)}</p>

                <div className={styles.tags}>
                    {product.tag === "New" && <span className={styles.tagNew}>New</span>}
                    {product.tag === "Promo" && <span className={styles.tagPromo}>Promo</span>}
                </div>

                <div className={styles.buttons}>
                    <Button variant="solid" ariaLabel={`Add ${product.title} to cart`}>Add</Button>
                    <Button variant="outline" ariaLabel={`Add ${product.title} to cart (outline)`}>Add</Button>
                    <Button variant="ghost" ariaLabel={`Add ${product.title} to cart (ghost)`}>Add</Button>
                </div>
            </div>
        </article>
    );
}
