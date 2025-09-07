import { useContext } from "react";
import styled from "styled-components";
import { ThemeContext } from "../context/ThemeContext";

const Nav = styled.nav`
  position: fixed; top: 0; left: 0; right: 0; height: 60px;
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 16px;
  background: ${({ theme }) => theme.bg};
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  color: ${({ theme }) => theme.textNavbar};
  transition: background 200ms, color 200ms;
`;

const Toggle = styled.button`
  width: 50px; height: 50px;
  border-radius: 50%;
  background: ${({ theme }) => theme.cardBg};
  display: flex; align-items: center; justify-content: center;
  border: none;
  cursor: pointer;
  transition: background 200ms;

  &:focus-visible { outline: 2px solid ${({ theme }) => theme.primary}; outline-offset: 2px; }
  svg { width: 24px; height: 24px; }
`;

const Cart = styled.div`
  display: flex; align-items: center; gap: 8px;
`;

export default function Navbar({ cartCount = 0 }) {
    const { themeName, toggleTheme } = useContext(ThemeContext);

    return (
        <Nav>
            <div>Logo</div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Toggle onClick={toggleTheme} aria-label="Toggle Theme">
                    {themeName === "light" ? (
                        <svg viewBox="0 0 16 16" fill="none" className="w-6 h-6">
                            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M7 3V0H9V3H7Z" fill="#000000"></path>
                                <path d="M9 13V16H7V13H9Z" fill="#000000"></path>
                                <path d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8Z" fill="#000000"></path>
                                <path d="M0 9H3V7H0V9Z" fill="#000000"></path>
                                <path d="M16 7H13V9H16V7Z" fill="#000000"></path>
                                <path d="M3.75735 5.17157L1.63603 3.05025L3.05025 1.63603L5.17157 3.75735L3.75735 5.17157Z" fill="#000000"></path>
                                <path d="M12.2426 10.8284L14.364 12.9497L12.9497 14.364L10.8284 12.2426L12.2426 10.8284Z" fill="#000000"></path>
                                <path d="M3.05025 14.364L5.17157 12.2426L3.75735 10.8284L1.63603 12.9498L3.05025 14.364Z" fill="#000000"></path>
                                <path d="M12.9497 1.63604L10.8284 3.75736L12.2426 5.17158L14.364 3.05026L12.9497 1.63604Z" fill="#000000"></path>
                            </g>
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path d="M3.32031 11.6835C3.32031 16.6541 7.34975 20.6835 12.3203 20.6835C16.1075 20.6835 19.3483 18.3443 20.6768 15.032C19.6402 15.4486 18.5059 15.6834 17.3203 15.6834C12.3497 15.6834 8.32031 11.654 8.32031 6.68342C8.32031 5.50338 8.55165 4.36259 8.96453 3.32996C5.65605 4.66028 3.32031 7.89912 3.32031 11.6835Z" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                            </g>
                        </svg>
                    )}
                </Toggle>
                <Cart aria-label={`Cart with ${cartCount} items`}>
                    🛒<span>{cartCount}</span>
                </Cart>
            </div>
        </Nav>
    );
}
