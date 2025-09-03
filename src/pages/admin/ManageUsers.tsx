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

export const ManageUsers: React.FC = () => {
  const users = Array.from({ length: 8 }).map((_, i) => ({ id: i + 1, name: `User ${i + 1}`, email: `user${i + 1}@mail.com`, role: ['customer', 'vendor', 'admin'][i % 3] }));
  return (
    <Container>
      <Title>Manage Users</Title>
      {users.map(u => (
        <Row key={u.id}>
          <div style={{ color: theme.colors.text, fontWeight: 600 }}>{u.name}</div>
          <div style={{ color: theme.colors.secondary }}>{u.email}</div>
          <div style={{ color: theme.colors.text }}>{u.role}</div>
          <div style={{ display: 'flex', gap: theme.spacing.sm, justifyContent: 'flex-end' }}>
            <Button variant="outline">Edit</Button>
            <Button variant="secondary">Disable</Button>
          </div>
        </Row>
      ))}
    </Container>
  );
};


