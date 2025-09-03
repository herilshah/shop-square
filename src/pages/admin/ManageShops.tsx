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

const Row = styled(Card)`
  padding: ${theme.spacing.lg};
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export const ManageShops: React.FC = () => {
  const shops = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, name: `Shop ${i + 1}`, owner: `Vendor ${i + 1}`, status: ['active', 'pending', 'suspended'][i % 3] }));
  return (
    <Container>
      <Title>Manage Shops</Title>
      {shops.map(s => (
        <Row key={s.id}>
          <div style={{ color: theme.colors.text, fontWeight: 600 }}>{s.name}</div>
          <div style={{ color: theme.colors.secondary }}>{s.owner}</div>
          <div style={{ color: theme.colors.text }}>{s.status}</div>
          <div style={{ display: 'flex', gap: theme.spacing.sm, justifyContent: 'flex-end' }}>
            <Button variant="outline">Review</Button>
            <Button variant="secondary">Suspend</Button>
          </div>
        </Row>
      ))}
    </Container>
  );
};


