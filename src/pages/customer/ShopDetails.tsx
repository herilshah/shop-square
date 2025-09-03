import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Star, ShoppingBag, Heart, Share2, Filter, Grid, List } from 'lucide-react';

const ShopContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const ShopHeader = styled.div`
  display: flex;
  gap: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
  }
`;

const ShopImage = styled.div`
  width: 200px;
  height: 200px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 64px;
  flex-shrink: 0;
`;

const ShopInfo = styled.div`
  flex: 1;
`;

const ShopName = styled.h1`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

const ShopDescription = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.lg};
  line-height: 1.6;
`;

const ShopStats = styled.div`
  display: flex;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  color: ${theme.colors.secondary};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;
`;

const ProductsSection = styled.section`
  margin-top: ${theme.spacing.xl};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
    align-items: stretch;
  }
`;

const SectionTitle = styled.h2`
  color: ${theme.colors.text};
`;

const Controls = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  align-items: center;
`;

const ViewToggle = styled.div`
  display: flex;
  border: 1px solid ${theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  overflow: hidden;
`;

const ViewButton = styled.button<{ active: boolean }>`
  padding: ${theme.spacing.sm};
  background-color: ${({ active }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ active }) => active ? theme.colors.white : theme.colors.text};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ active }) => active ? theme.colors.primary : theme.colors.gray[700]};
  }
`;

const ProductsGrid = styled.div<{ view: 'grid' | 'list' }>`
  display: grid;
  grid-template-columns: ${({ view }) => 
    view === 'grid' 
      ? 'repeat(auto-fill, minmax(250px, 1fr))' 
      : '1fr'
  };
  gap: ${theme.spacing.lg};
`;

const ProductCard = styled(Card)<{ view: 'grid' | 'list' }>`
  padding: ${theme.spacing.lg};
  cursor: pointer;
  transition: all 0.2s ease;
  display: ${({ view }) => view === 'list' ? 'flex' : 'block'};
  gap: ${({ view }) => view === 'list' ? theme.spacing.lg : '0'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
  }
`;

const ProductImage = styled.div<{ view: 'grid' | 'list' }>`
  width: ${({ view }) => view === 'list' ? '120px' : '100%'};
  height: ${({ view }) => view === 'list' ? '120px' : '200px'};
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: ${({ view }) => view === 'list' ? '32px' : '48px'};
  margin-bottom: ${({ view }) => view === 'list' ? '0' : theme.spacing.lg};
  flex-shrink: 0;
`;

const ProductInfo = styled.div`
  flex: 1;
`;

const ProductName = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

const ProductDescription = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.lg};
  line-height: 1.5;
`;

const ProductPrice = styled.div`
  font-size: 20px;
  font-weight: bold;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.spacing.lg};
`;

const ProductActions = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

const WishlistButton = styled(Button)`
  padding: ${theme.spacing.sm};
  min-width: auto;
`;

export const ShopDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [view, setView] = useState<'grid' | 'list'>('grid');

  // Mock shop data
  const shop = {
    id: id || '1',
    name: 'TechGear Pro',
    description: 'Your one-stop shop for the latest technology gadgets and accessories. We specialize in high-quality electronics, gaming peripherals, and smart home devices. Our mission is to bring you the best tech products at competitive prices.',
    rating: 4.8,
    reviewCount: 1247,
    productCount: 156,
    established: '2020',
    location: 'San Francisco, CA',
  };

  const products = [
    {
      id: 1,
      name: 'Wireless Gaming Headset',
      price: 129.99,
      description: 'High-quality wireless gaming headset with noise cancellation',
      image: '🎧',
      rating: 4.7,
      reviews: 89,
    },
    {
      id: 2,
      name: 'Mechanical Keyboard RGB',
      price: 89.99,
      description: 'RGB mechanical keyboard with customizable lighting',
      image: '⌨️',
      rating: 4.9,
      reviews: 156,
    },
    {
      id: 3,
      name: 'Gaming Mouse Pro',
      price: 79.99,
      description: 'Precision gaming mouse with adjustable DPI',
      image: '🖱️',
      rating: 4.6,
      reviews: 203,
    },
    {
      id: 4,
      name: 'Smart Watch Series 5',
      price: 299.99,
      description: 'Advanced smartwatch with health monitoring',
      image: '⌚',
      rating: 4.8,
      reviews: 67,
    },
    {
      id: 5,
      name: 'Bluetooth Speaker',
      price: 59.99,
      description: 'Portable Bluetooth speaker with 360-degree sound',
      image: '🔊',
      rating: 4.5,
      reviews: 134,
    },
    {
      id: 6,
      name: 'USB-C Hub',
      price: 39.99,
      description: 'Multi-port USB-C hub for laptops and tablets',
      image: '🔌',
      rating: 4.4,
      reviews: 78,
    },
  ];

  return (
    <ShopContainer>
      <ShopHeader>
        <ShopImage>
          <ShoppingBag size={64} />
        </ShopImage>
        <ShopInfo>
          <ShopName>{shop.name}</ShopName>
          <ShopDescription>{shop.description}</ShopDescription>
          
          <ShopStats>
            <Stat>
              <Star size={16} fill="currentColor" />
              {shop.rating} ({shop.reviewCount} reviews)
            </Stat>
            <Stat>
              <ShoppingBag size={16} />
              {shop.productCount} products
            </Stat>
            <Stat>
              📅 Established {shop.established}
            </Stat>
            <Stat>
              📍 {shop.location}
            </Stat>
          </ShopStats>

          <ActionButtons>
            <Button>
              <ShoppingBag size={16} />
              Browse Products
            </Button>
            <Button variant="outline">
              <Heart size={16} />
              Follow Shop
            </Button>
            <Button variant="secondary">
              <Share2 size={16} />
              Share
            </Button>
          </ActionButtons>
        </ShopInfo>
      </ShopHeader>

      <ProductsSection>
        <SectionHeader>
          <SectionTitle>Products ({products.length})</SectionTitle>
          <Controls>
            <Button variant="secondary" size="sm">
              <Filter size={16} />
              Filter
            </Button>
            <ViewToggle>
              <ViewButton
                active={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <Grid size={16} />
              </ViewButton>
              <ViewButton
                active={view === 'list'}
                onClick={() => setView('list')}
              >
                <List size={16} />
              </ViewButton>
            </ViewToggle>
          </Controls>
        </SectionHeader>

        <ProductsGrid view={view}>
          {products.map((product) => (
            <ProductCard key={product.id} view={view}>
              <ProductImage view={view}>
                {product.image}
              </ProductImage>
              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <ProductDescription>{product.description}</ProductDescription>
                <ProductPrice>${product.price}</ProductPrice>
                <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm, marginBottom: theme.spacing.lg }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.xs }}>
                    <Star size={14} fill="currentColor" />
                    {product.rating}
                  </div>
                  <span style={{ color: theme.colors.secondary, fontSize: '14px' }}>
                    ({product.reviews} reviews)
                  </span>
                </div>
                <ProductActions>
                  <Button fullWidth>
                    Add to Cart
                  </Button>
                  <WishlistButton variant="outline">
                    <Heart size={16} />
                  </WishlistButton>
                </ProductActions>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>
    </ShopContainer>
  );
};
