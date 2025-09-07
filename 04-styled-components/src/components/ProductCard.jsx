import { useState, useEffect } from "react";
import styled from "styled-components";
import Button from "./Button";
import Skeleton from "./Skeleton";

const Card = styled.article`
  display: flex; flex-direction: column; gap: 12px;
  align-items: stretch;
  padding: 16px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: 0 2px 4px ${({ theme }) => theme.shadow};
  min-height: 320px;
  transition: transform 200ms, box-shadow 200ms, background 200ms;

  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 14px ${({ theme }) => theme.shadow};
  }
`;

const Image = styled.img`
  width: 100%; aspect-ratio: 1; object-fit: cover;
  border-radius: ${({ theme }) => theme.radius};
`;

const Title = styled.h3`
  font-weight: bold; font-size: 1rem;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
  color: ${({ theme }) => theme.textCardTitle};
`;

const Price = styled.p` color: ${({ theme }) => theme.textCardPrice}; `;
const Rating = styled.p` color: ${({ theme }) => theme.textCardRating}; `;
const Tags = styled.div` display: flex; gap: 8px; `;
const TagNew = styled.span`
  background: ${({ theme }) => theme.tagNew}; color: white;
  padding: 4px 8px; border-radius: 6px; font-size: 0.8rem;
`;
const TagPromo = styled.span`
  background: ${({ theme }) => theme.tagPromo}; color: white;
  padding: 4px 8px; border-radius: 6px; font-size: 0.8rem;
`;
const Buttons = styled.div` display: flex; gap: 8px; margin-top: 8px; `;

export default function ProductCard({ product }) {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 900);
        return () => clearTimeout(t);
    }, []);
    if (loading) return <Skeleton />;

    return (
        <Card tabIndex="0" aria-labelledby={`title-${product.id}`}>
            <Image src={product.image} alt={product.title} loading="lazy" />
            <Title id={`title-${product.id}`}>{product.title}</Title>
            <Price>${product.price.toFixed(2)}</Price>
            <Rating aria-label={`${product.rating} out of 5`}>
                {'★'.repeat(product.rating)}
            </Rating>
            <Tags>
                {product.tag === 'New' && <TagNew>New</TagNew>}
                {product.tag === 'Promo' && <TagPromo>Promo</TagPromo>}
            </Tags>
            <Buttons>
                <Button variant="solid" aria-label={`Add ${product.title}`}>Add</Button>
                <Button variant="outline" aria-label={`Add ${product.title} (outline)`}>Add</Button>
                <Button variant="ghost" aria-label={`Add ${product.title} (ghost)`}>Add</Button>
            </Buttons>
        </Card>
    );
}
