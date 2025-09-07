import { ThemeProvider } from "./context/ThemeContext";
import { GlobalStyles } from "./GlobalStyles";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import styled from "styled-components";

const Grid = styled.main`
  padding-top: 70px;
  display: grid;
  gap: 24px;
  padding: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
  @media (min-width: 481px) and (max-width: 768px) {
    grid-template-columns: repeat(2,1fr);
  }
  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(3,1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4,1fr);
  }
`;

export default function App() {
    return (
        <ThemeProvider>
            <GlobalStyles />
            <Navbar cartCount={2} />
            <Grid>
                {products.map(p => <ProductCard key={p.id} product={p} />)}
            </Grid>
        </ThemeProvider>
    );
}
