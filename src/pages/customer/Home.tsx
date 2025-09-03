import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Search, Star, ShoppingBag, TrendingUp, Users, Award } from 'lucide-react';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Hero = styled.section`
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
  padding: ${theme.spacing.xxl} 0;
`;

const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
  line-height: 1.2;

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: 36px;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 20px;
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xl};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const SearchBar = styled.div`
  display: flex;
  max-width: 600px;
  margin: 0 auto ${theme.spacing.xl};
  background-color: ${theme.colors.buttonBlock};
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid ${theme.colors.gray[600]};
  overflow: hidden;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  background: transparent;
  border: none;
  color: ${theme.colors.text};
  font-size: 16px;

  &::placeholder {
    color: ${theme.colors.secondary};
  }

  &:focus {
    outline: none;
  }
`;

const SearchButton = styled(Button)`
  border-radius: 0;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
`;

const StatsSection = styled.section`
  margin-bottom: ${theme.spacing.xxl};
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 32px;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${theme.spacing.lg};
`;

const StatCard = styled(Card)`
  text-align: center;
  padding: ${theme.spacing.xl};
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${theme.spacing.lg};
  color: ${theme.colors.white};
`;

const StatNumber = styled.div`
  font-size: 36px;
  font-weight: bold;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.spacing.sm};
`;

const StatLabel = styled.div`
  color: ${theme.colors.secondary};
  font-size: 16px;
`;

const FeaturedShops = styled.section`
  margin-bottom: ${theme.spacing.xxl};
`;

const ShopsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.lg};
`;

const ShopCard = styled(Card)`
  padding: ${theme.spacing.lg};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.lg};
  }
`;

const ShopImage = styled.div`
  width: 100%;
  height: 200px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.md};
  margin-bottom: ${theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 48px;
`;

const ShopName = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

const ShopDescription = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.lg};
  line-height: 1.5;
`;

const ShopStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  color: ${theme.colors.secondary};
`;

const ProductCount = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const CTA = styled.section`
  text-align: center;
  padding: ${theme.spacing.xxl} 0;
  background-color: ${theme.colors.buttonBlock};
  border-radius: ${theme.borderRadius.xl};
  margin-bottom: ${theme.spacing.xxl};
`;

const CTATitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
`;

const CTASubtitle = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xl};
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing.lg};
  justify-content: center;

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const Home: React.FC = () => {
  const featuredShops = [
    {
      id: 1,
      name: 'TechGear Pro',
      description: 'Latest technology gadgets and accessories for tech enthusiasts.',
      rating: 4.8,
      products: 156,
      category: 'Electronics',
    },
    {
      id: 2,
      name: 'Fashion Forward',
      description: 'Trendy clothing and accessories for the modern lifestyle.',
      rating: 4.6,
      products: 89,
      category: 'Fashion',
    },
    {
      id: 3,
      name: 'Home & Garden',
      description: 'Everything you need to make your home beautiful and comfortable.',
      rating: 4.9,
      products: 234,
      category: 'Home & Garden',
    },
  ];

  return (
    <HomeContainer>
      <Hero>
        <HeroTitle>Welcome to ShopSquare</HeroTitle>
        <HeroSubtitle>
          Discover amazing products from independent vendors. Shop with confidence and support small businesses.
        </HeroSubtitle>
        
        <SearchBar>
          <SearchInput placeholder="Search for products, shops, or categories..." />
          <SearchButton>
            <Search size={20} />
            Search
          </SearchButton>
        </SearchBar>
      </Hero>

      <StatsSection>
        <SectionTitle>Why Choose ShopSquare?</SectionTitle>
        <StatsGrid>
          <StatCard>
            <StatIcon>
              <Users size={24} />
            </StatIcon>
            <StatNumber>10K+</StatNumber>
            <StatLabel>Active Vendors</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>
              <ShoppingBag size={24} />
            </StatIcon>
            <StatNumber>500K+</StatNumber>
            <StatLabel>Products Available</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>
              <Award size={24} />
            </StatIcon>
            <StatNumber>99.9%</StatNumber>
            <StatLabel>Customer Satisfaction</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>
              <TrendingUp size={24} />
            </StatIcon>
            <StatNumber>24/7</StatNumber>
            <StatLabel>Customer Support</StatLabel>
          </StatCard>
        </StatsGrid>
      </StatsSection>

      <FeaturedShops>
        <SectionTitle>Featured Shops</SectionTitle>
        <ShopsGrid>
          {featuredShops.map((shop) => (
            <Link key={shop.id} to={`/shop/${shop.id}`} style={{ textDecoration: 'none' }}>
              <ShopCard>
                <ShopImage>
                  <ShoppingBag size={48} />
                </ShopImage>
                <ShopName>{shop.name}</ShopName>
                <ShopDescription>{shop.description}</ShopDescription>
                <ShopStats>
                  <Rating>
                    <Star size={16} fill="currentColor" />
                    {shop.rating}
                  </Rating>
                  <ProductCount>{shop.products} products</ProductCount>
                </ShopStats>
                <Button variant="outline" fullWidth>
                  Visit Shop
                </Button>
              </ShopCard>
            </Link>
          ))}
        </ShopsGrid>
      </FeaturedShops>

      <CTA>
        <CTATitle>Ready to Start Shopping?</CTATitle>
        <CTASubtitle>
          Join thousands of satisfied customers and discover amazing products from independent vendors.
        </CTASubtitle>
        <ButtonGroup>
          <Button size="lg">
            <Link to="/shops" style={{ color: 'inherit', textDecoration: 'none' }}>
              Browse All Shops
            </Link>
          </Button>
          <Button variant="outline" size="lg">
            <Link to="/register" style={{ color: 'inherit', textDecoration: 'none' }}>
              Create Account
            </Link>
          </Button>
        </ButtonGroup>
      </CTA>
    </HomeContainer>
  );
};
