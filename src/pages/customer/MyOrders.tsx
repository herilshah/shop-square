import React, { useState } from 'react';
import styled from 'styled-components';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Package, Eye, Star, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const OrdersContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const OrdersHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
    align-items: stretch;
  }
`;

const OrdersTitle = styled.h1`
  color: ${theme.colors.text};
`;

const FilterTabs = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  overflow: hidden;
`;

const FilterTab = styled.button<{ active: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${({ active }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ active }) => active ? theme.colors.white : theme.colors.text};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;

  &:hover {
    background-color: ${({ active }) => active ? theme.colors.primary : theme.colors.gray[700]};
  }
`;

const OrdersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const OrderCard = styled(Card)`
  padding: ${theme.spacing.lg};
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
  }
`;

const OrderInfo = styled.div`
  flex: 1;
`;

const OrderNumber = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

const OrderDate = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

const OrderTotal = styled.p`
  color: ${theme.colors.primary};
  font-weight: bold;
  font-size: 18px;
`;

const OrderStatus = styled.div<{ status: string }>`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  font-size: 14px;
  font-weight: 500;
  background-color: ${({ status }) => {
    switch (status) {
      case 'delivered': return 'rgba(0, 255, 0, 0.1)';
      case 'shipped': return 'rgba(0, 123, 255, 0.1)';
      case 'processing': return 'rgba(255, 193, 7, 0.1)';
      case 'cancelled': return 'rgba(255, 61, 0, 0.1)';
      default: return theme.colors.gray[700];
    }
  }};
  color: ${({ status }) => {
    switch (status) {
      case 'delivered': return '#00ff00';
      case 'shipped': return '#007bff';
      case 'processing': return '#ffc107';
      case 'cancelled': return theme.colors.primary;
      default: return theme.colors.text;
    }
  }};
  border: 1px solid ${({ status }) => {
    switch (status) {
      case 'delivered': return '#00ff00';
      case 'shipped': return '#007bff';
      case 'processing': return '#ffc107';
      case 'cancelled': return theme.colors.primary;
      default: return theme.colors.gray[600];
    }
  }};
`;

const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

const OrderItem = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  align-items: center;
`;

const ItemImage = styled.div`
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

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.div`
  color: ${theme.colors.text};
  font-weight: 500;
  margin-bottom: ${theme.spacing.xs};
`;

const ItemDetails = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const ItemPrice = styled.div`
  color: ${theme.colors.primary};
  font-weight: bold;
`;

const OrderActions = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const ActionButton = styled(Button)`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: 14px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxl};
`;

const EmptyIcon = styled.div`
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

const EmptyTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

const EmptyText = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xl};
`;

export const MyOrders: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 299.97,
      items: [
        { id: 1, name: 'Wireless Gaming Headset', price: 129.99, quantity: 1, image: '🎧' },
        { id: 2, name: 'Mechanical Keyboard RGB', price: 89.99, quantity: 2, image: '⌨️' },
      ],
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'shipped',
      total: 79.99,
      items: [
        { id: 3, name: 'Gaming Mouse Pro', price: 79.99, quantity: 1, image: '🖱️' },
      ],
    },
    {
      id: 'ORD-003',
      date: '2024-01-08',
      status: 'processing',
      total: 159.98,
      items: [
        { id: 4, name: 'Smart Watch Series 5', price: 299.99, quantity: 1, image: '⌚' },
      ],
    },
    {
      id: 'ORD-004',
      date: '2024-01-05',
      status: 'cancelled',
      total: 49.99,
      items: [
        { id: 5, name: 'Bluetooth Speaker', price: 59.99, quantity: 1, image: '🔊' },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle size={16} />;
      case 'shipped': return <Truck size={16} />;
      case 'processing': return <Clock size={16} />;
      case 'cancelled': return <XCircle size={16} />;
      default: return <Package size={16} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return 'Delivered';
      case 'shipped': return 'Shipped';
      case 'processing': return 'Processing';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  const filteredOrders = activeFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeFilter);

  const filters = [
    { key: 'all', label: 'All Orders' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  if (filteredOrders.length === 0) {
    return (
      <OrdersContainer>
        <OrdersHeader>
          <OrdersTitle>My Orders</OrdersTitle>
          <FilterTabs>
            {filters.map((filter) => (
              <FilterTab
                key={filter.key}
                active={activeFilter === filter.key}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </FilterTab>
            ))}
          </FilterTabs>
        </OrdersHeader>

        <EmptyState>
          <EmptyIcon>
            <Package size={48} />
          </EmptyIcon>
          <EmptyTitle>No orders found</EmptyTitle>
          <EmptyText>
            {activeFilter === 'all' 
              ? "You haven't placed any orders yet."
              : `No orders with status "${getStatusText(activeFilter)}" found.`
            }
          </EmptyText>
          <Button size="lg">
            Start Shopping
          </Button>
        </EmptyState>
      </OrdersContainer>
    );
  }

  return (
    <OrdersContainer>
      <OrdersHeader>
        <OrdersTitle>My Orders</OrdersTitle>
        <FilterTabs>
          {filters.map((filter) => (
            <FilterTab
              key={filter.key}
              active={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </FilterTab>
          ))}
        </FilterTabs>
      </OrdersHeader>

      <OrdersList>
        {filteredOrders.map((order) => (
          <OrderCard key={order.id}>
            <OrderHeader>
              <OrderInfo>
                <OrderNumber>Order #{order.id}</OrderNumber>
                <OrderDate>Placed on {new Date(order.date).toLocaleDateString()}</OrderDate>
                <OrderTotal>Total: ${order.total.toFixed(2)}</OrderTotal>
              </OrderInfo>
              <OrderStatus status={order.status}>
                {getStatusIcon(order.status)}
                {getStatusText(order.status)}
              </OrderStatus>
            </OrderHeader>

            <OrderItems>
              {order.items.map((item) => (
                <OrderItem key={item.id}>
                  <ItemImage>
                    {item.image}
                  </ItemImage>
                  <ItemInfo>
                    <ItemName>{item.name}</ItemName>
                    <ItemDetails>Quantity: {item.quantity}</ItemDetails>
                  </ItemInfo>
                  <ItemPrice>${(item.price * item.quantity).toFixed(2)}</ItemPrice>
                </OrderItem>
              ))}
            </OrderItems>

            <OrderActions>
              <ActionButton variant="outline">
                <Eye size={16} />
                View Details
              </ActionButton>
              {order.status === 'delivered' && (
                <ActionButton variant="outline">
                  <Star size={16} />
                  Leave Review
                </ActionButton>
              )}
              {order.status === 'processing' && (
                <ActionButton variant="secondary">
                  Cancel Order
                </ActionButton>
              )}
              {order.status === 'delivered' && (
                <ActionButton variant="outline">
                  Reorder
                </ActionButton>
              )}
            </OrderActions>
          </OrderCard>
        ))}
      </OrdersList>
    </OrdersContainer>
  );
};
