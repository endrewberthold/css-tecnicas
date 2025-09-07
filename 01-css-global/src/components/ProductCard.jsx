import { useState, useEffect } from "react";
import Button from "./Button";
import Skeleton from "./Skeleton";

export default function ProductCard({ product }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000); // simula delay
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Skeleton />;
    }

    return (
        <div tabIndex="0" className="product-card">
            <img
                src={product.image}
                alt={product.title}
                loading="lazy"
            />
            <h3>{product.title}</h3>
            <p>${product.price.toFixed(2)}</p>
            <p className="rating">{'★'.repeat(product.rating)}</p>
            <div className="tags">
                {product.tag === "New" && <span className="tag-new">New</span>}
                {product.tag === "Promo" && <span className="tag-promo">Promo</span>}
            </div>
            <div className="buttons">
                <Button variant="solid">Add</Button>
                <Button variant="outline">Add</Button>
                <Button variant="ghost">Add</Button>
            </div>
        </div>
    );
}
