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

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xl};
`;

const Title = styled.h1`
  color: ${theme.colors.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: ${theme.spacing.lg};
`;

const ProductCard = styled(Card)`
  padding: ${theme.spacing.lg};
`;

const Placeholder = styled.div`
  height: 160px;
  border-radius: ${theme.borderRadius.md};
  background: ${theme.colors.gray[700]};
  margin-bottom: ${theme.spacing.md};
`;

export const ProductManagement: React.FC = () => {
  const products = Array.from({ length: 8 }).map((_, i) => ({ id: i + 1, name: `Product ${i + 1}`, price: 49.99 + i }));
  return (
    <Container>
      <Header>
        <Title>Product Management</Title>
        <Button>New Product</Button>
      </Header>
      <Grid>
        {products.map(p => (
          <ProductCard key={p.id}>
            <Placeholder />
            <div style={{ color: theme.colors.text, fontWeight: 600 }}>{p.name}</div>
            <div style={{ color: theme.colors.primary, margin: `${theme.spacing.xs} 0` }}>${p.price.toFixed(2)}</div>
            <div style={{ display: 'flex', gap: theme.spacing.sm }}>
              <Button variant="outline">Edit</Button>
              <Button variant="secondary">Disable</Button>
            </div>
          </ProductCard>
        ))}
      </Grid>
    </Container>
  );
};


