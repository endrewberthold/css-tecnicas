import { useState, useEffect } from "react";
import Button from "./Button";
import Skeleton from "./Skeleton";

export default function ProductCard({ product }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 900);
        return () => clearTimeout(t);
    }, []);

    if (loading) return <Skeleton />;

    return (
        <article
            className="card p-4 min-h-[320px] flex flex-col gap-3 hover:translate-y-[-4px] hover:shadow-card-hover transition-transform"
            tabIndex="0"
            aria-labelledby={`title-${product.id}`}
        >
            <img className="w-full aspect-square object-cover rounded-[8px]" src={product.image} alt={product.title} loading="lazy" />

            <div className="flex flex-col gap-2">
                <h3 id={`title-${product.id}`} className="font-bold text-sm leading-snug text-[var(--text-card-title)] line-clamp-2">
                    {product.title}
                </h3>

                <p className="text-[var(--text-card-price)]">${product.price.toFixed(2)}</p>

                <p className="text-[var(--text-card-rating)]" aria-label={`${product.rating} out of 5`}>
                    {'★'.repeat(product.rating)}
                </p>

                <div className="flex gap-2">
                    {product.tag === "New" && <span className="text-white text-xs px-2 py-0.5 rounded bg-[var(--tag-new)]">New</span>}
                    {product.tag === "Promo" && <span className="text-white text-xs px-2 py-0.5 rounded bg-[var(--tag-promo)]">Promo</span>}
                </div>

                <div className="flex gap-2 mt-2">
                    <Button variant="solid" ariaLabel={`Add ${product.title}`}>Add</Button>
                    <Button variant="outline" ariaLabel={`Add ${product.title} (outline)`}>Add</Button>
                    <Button variant="ghost" ariaLabel={`Add ${product.title} (ghost)`}>Add</Button>
                </div>
            </div>
        </article>
    );
}
