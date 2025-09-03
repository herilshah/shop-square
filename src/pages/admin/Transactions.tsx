import React from 'react';
import styled from 'styled-components';
import { Card } from '../../components/Card';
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
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export const Transactions: React.FC = () => {
  const txs = Array.from({ length: 10 }).map((_, i) => ({ id: `TX-${1000 + i}`, type: ['order', 'payout'][i % 2], amount: 20 + i * 5, createdAt: new Date().toISOString().slice(0, 10) }));
  return (
    <Container>
      <Title>Transactions</Title>
      {txs.map(t => (
        <Row key={t.id}>
          <div style={{ color: theme.colors.text, fontWeight: 600 }}>{t.id}</div>
          <div style={{ color: theme.colors.secondary }}>{t.type}</div>
          <div style={{ color: theme.colors.primary, fontWeight: 600 }}>${t.amount.toFixed(2)}</div>
          <div style={{ color: theme.colors.text }}>{t.createdAt}</div>
        </Row>
      ))}
    </Container>
  );
};


