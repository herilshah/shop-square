import React from 'react';
import styled from 'styled-components';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { Users, Store, DollarSign, Shield } from 'lucide-react';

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

const Icon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const AdminDashboard: React.FC = () => {
  return (
    <Container>
      <Title>Admin Dashboard</Title>
      <Grid>
        <StatCard>
          <Icon><Users size={18} /></Icon>
          <div>
            <div style={{ color: theme.colors.secondary, fontSize: 14 }}>Users</div>
            <div style={{ color: theme.colors.text, fontWeight: 700, fontSize: 24 }}>12,456</div>
          </div>
        </StatCard>
        <StatCard>
          <Icon><Store size={18} /></Icon>
          <div>
            <div style={{ color: theme.colors.secondary, fontSize: 14 }}>Shops</div>
            <div style={{ color: theme.colors.text, fontWeight: 700, fontSize: 24 }}>1,023</div>
          </div>
        </StatCard>
        <StatCard>
          <Icon><DollarSign size={18} /></Icon>
          <div>
            <div style={{ color: theme.colors.secondary, fontSize: 14 }}>GMV (30d)</div>
            <div style={{ color: theme.colors.text, fontWeight: 700, fontSize: 24 }}>$842k</div>
          </div>
        </StatCard>
        <StatCard>
          <Icon><Shield size={18} /></Icon>
          <div>
            <div style={{ color: theme.colors.secondary, fontSize: 14 }}>Disputes</div>
            <div style={{ color: theme.colors.text, fontWeight: 700, fontSize: 24 }}>12</div>
          </div>
        </StatCard>
      </Grid>
    </Container>
  );
};


