import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';

const CartContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const CartHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

const BackButton = styled(Button)`
  padding: ${theme.spacing.sm};
  min-width: auto;
`;

const CartTitle = styled.h1`
  color: ${theme.colors.text};
  flex: 1;
`;

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const CartItem = styled(Card)`
  padding: ${theme.spacing.lg};
  display: flex;
  gap: ${theme.spacing.lg};
  align-items: center;

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    text-align: center;
  }
`;

const ItemImage = styled.div`
  width: 120px;
  height: 120px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 48px;
  flex-shrink: 0;
`;

const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const ItemName = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs};
`;

const ItemDescription = styled.p`
  color: ${theme.colors.secondary};
  font-size: 14px;
  margin-bottom: ${theme.spacing.sm};
`;

const ItemPrice = styled.div`
  font-size: 18px;
  font-weight: bold;
  color: ${theme.colors.primary};
`;

const ItemControls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid ${theme.colors.gray[600]};
  background-color: ${theme.colors.buttonBlock};
  color: ${theme.colors.text};
  border-radius: ${theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.primary};
  }
`;

const QuantityDisplay = styled.div`
  min-width: 40px;
  text-align: center;
  color: ${theme.colors.text};
  font-weight: 500;
`;

const RemoveButton = styled(Button)`
  padding: ${theme.spacing.sm};
  min-width: auto;
  background-color: transparent;
  color: ${theme.colors.primary};
  border: 1px solid ${theme.colors.primary};

  &:hover {
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
  }
`;

const SummaryCard = styled(Card)`
  padding: ${theme.spacing.lg};
  height: fit-content;
  position: sticky;
  top: ${theme.spacing.xl};
`;

const SummaryTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
`;

const SummaryLabel = styled.span`
  color: ${theme.colors.secondary};
`;

const SummaryValue = styled.span`
  color: ${theme.colors.text};
  font-weight: 500;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: ${theme.spacing.lg} 0;
  padding-top: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.gray[700]};
`;

const TotalLabel = styled.span`
  color: ${theme.colors.text};
  font-size: 18px;
  font-weight: bold;
`;

const TotalValue = styled.span`
  color: ${theme.colors.primary};
  font-size: 24px;
  font-weight: bold;
`;

const CheckoutButton = styled(Button)`
  width: 100%;
  margin-bottom: ${theme.spacing.md};
`;

const ContinueShoppingButton = styled(Button)`
  width: 100%;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxl};
`;

const EmptyCartIcon = styled.div`
  width: 120px;
  height: 120px;
  background-color: ${theme.colors.gray[700]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${theme.spacing.lg};
  color: ${theme.colors.secondary};
  font-size: 48px;
`;

const EmptyCartTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

const EmptyCartText = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xl};
`;

export const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Wireless Gaming Headset',
      description: 'High-quality wireless gaming headset with noise cancellation',
      price: 129.99,
      quantity: 1,
      image: '🎧',
    },
    {
      id: 2,
      name: 'Mechanical Keyboard RGB',
      description: 'RGB mechanical keyboard with customizable lighting',
      price: 89.99,
      quantity: 2,
      image: '⌨️',
    },
    {
      id: 3,
      name: 'Gaming Mouse Pro',
      description: 'Precision gaming mouse with adjustable DPI',
      price: 79.99,
      quantity: 1,
      image: '🖱️',
    },
  ]);

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <CartHeader>
          <BackButton variant="secondary">
            <ArrowLeft size={16} />
          </BackButton>
          <CartTitle>Shopping Cart</CartTitle>
        </CartHeader>

        <EmptyCart>
          <EmptyCartIcon>
            <ShoppingBag size={48} />
          </EmptyCartIcon>
          <EmptyCartTitle>Your cart is empty</EmptyCartTitle>
          <EmptyCartText>
            Looks like you haven't added any items to your cart yet.
          </EmptyCartText>
          <Button size="lg">
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              Start Shopping
            </Link>
          </Button>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartHeader>
        <BackButton variant="secondary">
          <ArrowLeft size={16} />
        </BackButton>
        <CartTitle>Shopping Cart ({cartItems.length} items)</CartTitle>
      </CartHeader>

      <CartContent>
        <CartItems>
          {cartItems.map((item) => (
            <CartItem key={item.id}>
              <ItemImage>
                {item.image}
              </ItemImage>
              <ItemInfo>
                <ItemName>{item.name}</ItemName>
                <ItemDescription>{item.description}</ItemDescription>
                <ItemPrice>${item.price}</ItemPrice>
              </ItemInfo>
              <ItemControls>
                <QuantityControls>
                  <QuantityButton onClick={() => updateQuantity(item.id, -1)}>
                    <Minus size={14} />
                  </QuantityButton>
                  <QuantityDisplay>{item.quantity}</QuantityDisplay>
                  <QuantityButton onClick={() => updateQuantity(item.id, 1)}>
                    <Plus size={14} />
                  </QuantityButton>
                </QuantityControls>
                <RemoveButton onClick={() => removeItem(item.id)}>
                  <Trash2 size={16} />
                </RemoveButton>
              </ItemControls>
            </CartItem>
          ))}
        </CartItems>

        <SummaryCard>
          <SummaryTitle>Order Summary</SummaryTitle>
          
          <SummaryRow>
            <SummaryLabel>Subtotal</SummaryLabel>
            <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
          </SummaryRow>
          
          <SummaryRow>
            <SummaryLabel>Shipping</SummaryLabel>
            <SummaryValue>
              {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
            </SummaryValue>
          </SummaryRow>
          
          <SummaryRow>
            <SummaryLabel>Tax</SummaryLabel>
            <SummaryValue>${tax.toFixed(2)}</SummaryValue>
          </SummaryRow>
          
          <TotalRow>
            <TotalLabel>Total</TotalLabel>
            <TotalValue>${total.toFixed(2)}</TotalValue>
          </TotalRow>

          <CheckoutButton size="lg">
            <Link to="/checkout" style={{ color: 'inherit', textDecoration: 'none' }}>
              Proceed to Checkout
            </Link>
          </CheckoutButton>
          
          <ContinueShoppingButton variant="outline">
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              Continue Shopping
            </Link>
          </ContinueShoppingButton>
        </SummaryCard>
      </CartContent>
    </CartContainer>
  );
};
