import React from 'react';
import styled from 'styled-components';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { theme } from '../../styles/theme';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Title = styled.h1`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const Row = styled(Card)`
  padding: ${theme.spacing.lg};
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export const OrdersManagement: React.FC = () => {
  const orders = Array.from({ length: 6 }).map((_, i) => ({
    id: `ORD-${1000 + i}`,
    customer: `Customer ${i + 1}`,
    total: 49.99 + i * 10,
    status: ['processing', 'shipped', 'delivered'][i % 3],
  }));

  return (
    <Container>
      <Title>Orders Management</Title>
      <List>
        {orders.map(o => (
          <Row key={o.id}>
            <div style={{ color: theme.colors.text, fontWeight: 600 }}>{o.id}</div>
            <div style={{ color: theme.colors.secondary }}>{o.customer}</div>
            <div style={{ color: theme.colors.primary, fontWeight: 600 }}>${o.total.toFixed(2)}</div>
            <div style={{ display: 'flex', gap: theme.spacing.sm, justifyContent: 'flex-end' }}>
              <Button variant="outline">View</Button>
              <Button variant="secondary">Advance</Button>
            </div>
          </Row>
        ))}
      </List>
    </Container>
  );
};


