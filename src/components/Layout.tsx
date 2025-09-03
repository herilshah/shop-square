import React from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
`;

const Header = styled.header`
  background-color: ${theme.colors.buttonBlock};
  border-bottom: 1px solid ${theme.colors.gray[700]};
  padding: ${theme.spacing.md} 0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.h1`
  color: ${theme.colors.primary};
  font-size: 24px;
  font-weight: 700;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
`;

const NavLink = styled.a`
  color: ${theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const Main = styled.main`
  flex: 1;
  padding: ${theme.spacing.xl} 0;
`;

const Footer = styled.footer`
  background-color: ${theme.colors.buttonBlock};
  border-top: 1px solid ${theme.colors.gray[700]};
  padding: ${theme.spacing.xl} 0;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
  text-align: center;
  color: ${theme.colors.secondary};
`;

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <LayoutContainer>
      <Header>
        <HeaderContent>
          <Logo>ShopSquare</Logo>
          <Nav>
            <NavLink href="/">Home</NavLink>
            <NavLink href="/cart">Cart</NavLink>
            <NavLink href="/orders">My Orders</NavLink>
            <NavLink href="/vendor">Vendor</NavLink>
            <NavLink href="/admin">Admin</NavLink>
            <NavLink href="/login">Login</NavLink>
            <NavLink href="/register">Register</NavLink>
          </Nav>
        </HeaderContent>
      </Header>
      <Main>
        {children}
      </Main>
      <Footer>
        <FooterContent>
          <p>&copy; 2024 ShopSquare. All rights reserved.</p>
        </FooterContent>
      </Footer>
    </LayoutContainer>
  );
};
