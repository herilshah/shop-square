import React from 'react';
import styled from 'styled-components';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { theme } from '../../styles/theme';
import { Package, ShoppingCart, DollarSign, Users } from 'lucide-react';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Title = styled.h1`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: ${theme.spacing.lg};
`;

const StatCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

const StatIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatLabel = styled.span`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

const StatValue = styled.span`
  color: ${theme.colors.text};
  font-size: 24px;
  font-weight: 700;
`;

const Actions = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.xl};
`;

export const VendorDashboard: React.FC = () => {
  return (
    <Container>
      <Title>Vendor Dashboard</Title>
      <Grid>
        <StatCard>
          <StatIcon>
            <DollarSign size={18} />
          </StatIcon>
          <StatContent>
            <StatLabel>Revenue (30d)</StatLabel>
            <StatValue>$12,340</StatValue>
          </StatContent>
        </StatCard>
        <StatCard>
          <StatIcon>
            <ShoppingCart size={18} />
          </StatIcon>
          <StatContent>
            <StatLabel>Orders</StatLabel>
            <StatValue>187</StatValue>
          </StatContent>
        </StatCard>
        <StatCard>
          <StatIcon>
            <Package size={18} />
          </StatIcon>
          <StatContent>
            <StatLabel>Products</StatLabel>
            <StatValue>56</StatValue>
          </StatContent>
        </StatCard>
        <StatCard>
          <StatIcon>
            <Users size={18} />
          </StatIcon>
          <StatContent>
            <StatLabel>Customers</StatLabel>
            <StatValue>1,024</StatValue>
          </StatContent>
        </StatCard>
      </Grid>

      <Actions>
        <Button>New Product</Button>
        <Button variant="outline">View Orders</Button>
      </Actions>
    </Container>
  );
};


