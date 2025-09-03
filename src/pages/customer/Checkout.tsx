import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { ArrowLeft, CreditCard, Truck, Shield } from 'lucide-react';

const CheckoutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const CheckoutHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

const BackButton = styled(Button)`
  padding: ${theme.spacing.sm};
  min-width: auto;
`;

const CheckoutTitle = styled.h1`
  color: ${theme.colors.text};
  flex: 1;
`;

const CheckoutContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const CheckoutForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};
`;

const FormSection = styled(Card)`
  padding: ${theme.spacing.lg};
`;

const SectionTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FullWidthField = styled.div`
  grid-column: 1 / -1;
`;

const PaymentMethods = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const PaymentMethod = styled.label`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.primary};
  }
`;

const RadioInput = styled.input`
  margin: 0;
`;

const PaymentIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.primary};
`;

const PaymentText = styled.div`
  flex: 1;
`;

const PaymentName = styled.div`
  color: ${theme.colors.text};
  font-weight: 500;
`;

const PaymentDescription = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const OrderSummary = styled(Card)`
  padding: ${theme.spacing.lg};
  height: fit-content;
  position: sticky;
  top: ${theme.spacing.xl};
`;

const OrderItem = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
`;

const OrderItemImage = styled.div`
  width: 60px;
  height: 60px;
  background-color: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  font-size: 24px;
  flex-shrink: 0;
`;

const OrderItemInfo = styled.div`
  flex: 1;
`;

const OrderItemName = styled.div`
  color: ${theme.colors.text};
  font-weight: 500;
  margin-bottom: ${theme.spacing.xs};
`;

const OrderItemDetails = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
  margin-bottom: ${theme.spacing.xs};
`;

const OrderItemPrice = styled.div`
  color: ${theme.colors.primary};
  font-weight: bold;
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

const PlaceOrderButton = styled(Button)`
  width: 100%;
  margin-top: ${theme.spacing.lg};
`;

const SecurityBadges = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.lg};
  padding-top: ${theme.spacing.lg};
  border-top: 1px solid ${theme.colors.gray[700]};
`;

const SecurityBadge = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

export const Checkout: React.FC = () => {
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    
    // Payment Information
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    
    // Payment Method
    paymentMethod: 'card',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Order placed successfully:', formData);
      // Redirect to order confirmation
    } catch (err) {
      console.error('Order failed:', err);
    } finally {
      setLoading(false);
    }
  };

  // Mock order data
  const orderItems = [
    {
      id: 1,
      name: 'Wireless Gaming Headset',
      price: 129.99,
      quantity: 1,
      image: '🎧',
    },
    {
      id: 2,
      name: 'Mechanical Keyboard RGB',
      price: 89.99,
      quantity: 2,
      image: '⌨️',
    },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <CheckoutContainer>
      <CheckoutHeader>
        <BackButton variant="secondary">
          <ArrowLeft size={16} />
        </BackButton>
        <CheckoutTitle>Checkout</CheckoutTitle>
      </CheckoutHeader>

      <form onSubmit={handleSubmit}>
        <CheckoutContent>
          <CheckoutForm>
            <FormSection>
              <SectionTitle>
                <Truck size={20} />
                Shipping Information
              </SectionTitle>
              <FormGrid>
                <Input
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <FullWidthField>
                  <Input
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                </FullWidthField>
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Input
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <Input
                  label="ZIP Code"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </FormGrid>
            </FormSection>

            <FormSection>
              <SectionTitle>
                <CreditCard size={20} />
                Payment Information
              </SectionTitle>
              
              <PaymentMethods>
                <PaymentMethod>
                  <RadioInput
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <PaymentIcon>
                    <CreditCard size={20} />
                  </PaymentIcon>
                  <PaymentText>
                    <PaymentName>Credit/Debit Card</PaymentName>
                    <PaymentDescription>Visa, Mastercard, American Express</PaymentDescription>
                  </PaymentText>
                </PaymentMethod>
              </PaymentMethods>

              {formData.paymentMethod === 'card' && (
                <FormGrid style={{ marginTop: theme.spacing.lg }}>
                  <FullWidthField>
                    <Input
                      label="Card Number"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                      required
                      fullWidth
                    />
                  </FullWidthField>
                  <Input
                    label="Expiry Date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    required
                    fullWidth
                  />
                  <Input
                    label="CVV"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                    fullWidth
                  />
                  <Input
                    label="Cardholder Name"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                </FormGrid>
              )}
            </FormSection>
          </CheckoutForm>

          <OrderSummary>
            <h2 style={{ color: theme.colors.text, marginBottom: theme.spacing.lg }}>Order Summary</h2>
            
            {orderItems.map((item) => (
              <OrderItem key={item.id}>
                <OrderItemImage>
                  {item.image}
                </OrderItemImage>
                <OrderItemInfo>
                  <OrderItemName>{item.name}</OrderItemName>
                  <OrderItemDetails>Qty: {item.quantity}</OrderItemDetails>
                  <OrderItemPrice>${(item.price * item.quantity).toFixed(2)}</OrderItemPrice>
                </OrderItemInfo>
              </OrderItem>
            ))}

            <SummaryRow>
              <SummaryLabel>Subtotal</SummaryLabel>
              <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
            </SummaryRow>
            
            <SummaryRow>
              <SummaryLabel>Shipping</SummaryLabel>
              <SummaryValue>${shipping.toFixed(2)}</SummaryValue>
            </SummaryRow>
            
            <SummaryRow>
              <SummaryLabel>Tax</SummaryLabel>
              <SummaryValue>${tax.toFixed(2)}</SummaryValue>
            </SummaryRow>
            
            <TotalRow>
              <TotalLabel>Total</TotalLabel>
              <TotalValue>${total.toFixed(2)}</TotalValue>
            </TotalRow>

            <PlaceOrderButton
              type="submit"
              size="lg"
              disabled={loading}
            >
              {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
            </PlaceOrderButton>

            <SecurityBadges>
              <SecurityBadge>
                <Shield size={16} />
                Secure Payment
              </SecurityBadge>
              <SecurityBadge>
                <Truck size={16} />
                Free Returns
              </SecurityBadge>
            </SecurityBadges>
          </OrderSummary>
        </CheckoutContent>
      </form>
    </CheckoutContainer>
  );
};
