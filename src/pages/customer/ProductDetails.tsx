import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Star, Heart, Share2, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';

const ProductContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const ProductLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.xxl};
  margin-bottom: ${theme.spacing.xxl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const ImageSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const MainImage = styled.div`
  width: 100%;
  height: 400px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 120px;
`;

const ThumbnailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing.sm};
`;

const Thumbnail = styled.div`
  width: 100%;
  height: 80px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 32px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border: 2px solid ${theme.colors.primary};
  }
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const ProductTitle = styled.h1`
  color: ${theme.colors.text};
  font-size: 32px;
  line-height: 1.2;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const RatingStars = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

const RatingText = styled.span`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const ProductPrice = styled.div`
  font-size: 36px;
  font-weight: bold;
  color: ${theme.colors.primary};
`;

const ProductDescription = styled.p`
  color: ${theme.colors.secondary};
  line-height: 1.6;
  font-size: 16px;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const QuantityButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid ${theme.colors.gray[600]};
  background-color: ${theme.colors.buttonBlock};
  color: ${theme.colors.text};
  border-radius: ${theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.primary};
  }
`;

const QuantityInput = styled.input`
  width: 60px;
  height: 40px;
  text-align: center;
  border: 1px solid ${theme.colors.gray[600]};
  background-color: ${theme.colors.buttonBlock};
  color: ${theme.colors.text};
  border-radius: ${theme.borderRadius.md};
  font-size: 16px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;
`;

const WishlistButton = styled(Button)`
  padding: ${theme.spacing.md};
  min-width: auto;
`;

const ShareButton = styled(Button)`
  padding: ${theme.spacing.md};
  min-width: auto;
`;

const FeaturesSection = styled.section`
  margin-bottom: ${theme.spacing.xxl};
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.lg};
`;

const FeatureCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
`;

const FeatureIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.white};
  flex-shrink: 0;
`;

const FeatureText = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs};
`;

const FeatureDescription = styled.p`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const ReviewsSection = styled.section`
  margin-bottom: ${theme.spacing.xxl};
`;

const ReviewsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
`;

const ReviewsTitle = styled.h2`
  color: ${theme.colors.text};
`;

const ReviewsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const ReviewCard = styled(Card)`
  padding: ${theme.spacing.lg};
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
`;

const ReviewerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const ReviewerAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.white};
  font-weight: bold;
`;

const ReviewerName = styled.div`
  color: ${theme.colors.text};
  font-weight: 500;
`;

const ReviewDate = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const ReviewText = styled.p`
  color: ${theme.colors.text};
  line-height: 1.6;
`;

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data
  const product = {
    id: id || '1',
    name: 'Wireless Gaming Headset Pro',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.7,
    reviewCount: 89,
    description: 'Experience immersive gaming with our premium wireless gaming headset. Featuring advanced noise cancellation, crystal-clear audio, and a comfortable design for extended gaming sessions. Perfect for competitive gaming, streaming, and everyday use.',
    features: [
      'Advanced noise cancellation technology',
      '50mm drivers for superior audio quality',
      'Wireless connectivity with low latency',
      'Comfortable memory foam ear cushions',
      'RGB lighting with customizable effects',
      '20-hour battery life',
    ],
    images: ['🎧', '🎮', '🔊', '⚡'],
  };

  const reviews = [
    {
      id: 1,
      name: 'Alex Johnson',
      rating: 5,
      date: '2024-01-15',
      text: 'Amazing headset! The sound quality is incredible and the comfort is top-notch. Perfect for long gaming sessions.',
    },
    {
      id: 2,
      name: 'Sarah Chen',
      rating: 4,
      date: '2024-01-10',
      text: 'Great headset overall. The wireless connection is stable and the battery life is impressive. Only minor issue is the RGB lighting could be brighter.',
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      rating: 5,
      date: '2024-01-08',
      text: 'Best gaming headset I\'ve owned. The noise cancellation works perfectly and the audio quality is outstanding.',
    },
  ];

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  return (
    <ProductContainer>
      <ProductLayout>
        <ImageSection>
          <MainImage>
            {product.images[selectedImage]}
          </MainImage>
          <ThumbnailGrid>
            {product.images.map((image, index) => (
              <Thumbnail
                key={index}
                onClick={() => setSelectedImage(index)}
                style={{
                  border: selectedImage === index ? `2px solid ${theme.colors.primary}` : 'none'
                }}
              >
                {image}
              </Thumbnail>
            ))}
          </ThumbnailGrid>
        </ImageSection>

        <InfoSection>
          <ProductTitle>{product.name}</ProductTitle>
          
          <ProductRating>
            <RatingStars>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  color={i < Math.floor(product.rating) ? theme.colors.primary : theme.colors.gray[400]}
                />
              ))}
            </RatingStars>
            <RatingText>
              {product.rating} ({product.reviewCount} reviews)
            </RatingText>
          </ProductRating>

          <ProductPrice>
            ${product.price}
            {product.originalPrice && (
              <span style={{ 
                fontSize: '20px', 
                color: theme.colors.secondary, 
                textDecoration: 'line-through',
                marginLeft: theme.spacing.sm 
              }}>
                ${product.originalPrice}
              </span>
            )}
          </ProductPrice>

          <ProductDescription>{product.description}</ProductDescription>

          <QuantitySelector>
            <span style={{ color: theme.colors.text, fontWeight: 500 }}>Quantity:</span>
            <QuantityButton onClick={() => handleQuantityChange(-1)}>
              <Minus size={16} />
            </QuantityButton>
            <QuantityInput
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              min="1"
            />
            <QuantityButton onClick={() => handleQuantityChange(1)}>
              <Plus size={16} />
            </QuantityButton>
          </QuantitySelector>

          <ActionButtons>
            <Button size="lg" fullWidth>
              <ShoppingCart size={20} />
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </Button>
            <WishlistButton variant="outline">
              <Heart size={20} />
            </WishlistButton>
            <ShareButton variant="secondary">
              <Share2 size={20} />
            </ShareButton>
          </ActionButtons>
        </InfoSection>
      </ProductLayout>

      <FeaturesSection>
        <h2 style={{ color: theme.colors.text, marginBottom: theme.spacing.lg }}>Key Features</h2>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>
              <Truck size={24} />
            </FeatureIcon>
            <FeatureText>
              <FeatureTitle>Free Shipping</FeatureTitle>
              <FeatureDescription>Free shipping on orders over $50</FeatureDescription>
            </FeatureText>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>
              <Shield size={24} />
            </FeatureIcon>
            <FeatureText>
              <FeatureTitle>2-Year Warranty</FeatureTitle>
              <FeatureDescription>Comprehensive warranty coverage</FeatureDescription>
            </FeatureText>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>
              <RotateCcw size={24} />
            </FeatureIcon>
            <FeatureText>
              <FeatureTitle>30-Day Returns</FeatureTitle>
              <FeatureDescription>Hassle-free returns within 30 days</FeatureDescription>
            </FeatureText>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      <ReviewsSection>
        <ReviewsHeader>
          <ReviewsTitle>Customer Reviews</ReviewsTitle>
        </ReviewsHeader>
        <ReviewsList>
          {reviews.map((review) => (
            <ReviewCard key={review.id}>
              <ReviewHeader>
                <ReviewerInfo>
                  <ReviewerAvatar>
                    {review.name[0]}
                  </ReviewerAvatar>
                  <div>
                    <ReviewerName>{review.name}</ReviewerName>
                    <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.xs }}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < review.rating ? 'currentColor' : 'none'}
                          color={i < review.rating ? theme.colors.primary : theme.colors.gray[400]}
                        />
                      ))}
                    </div>
                  </div>
                </ReviewerInfo>
                <ReviewDate>{review.date}</ReviewDate>
              </ReviewHeader>
              <ReviewText>{review.text}</ReviewText>
            </ReviewCard>
          ))}
        </ReviewsList>
      </ReviewsSection>
    </ProductContainer>
  );
};
