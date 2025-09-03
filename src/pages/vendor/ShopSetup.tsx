import React from 'react';
import styled from 'styled-components';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { theme } from '../../styles/theme';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Title = styled.h1`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled(Card)`
  padding: ${theme.spacing.lg};
`;

const Full = styled.div`
  grid-column: 1 / -1;
`;

export const ShopSetup: React.FC = () => {
  return (
    <Container>
      <Title>Shop Setup</Title>
      <Section>
        <Form>
          <Input label="Shop Name" name="name" fullWidth />
          <Input label="Category" name="category" fullWidth />
          <Full>
            <Input label="Tagline" name="tagline" fullWidth />
          </Full>
          <Full>
            <Input label="Description" name="description" fullWidth />
          </Full>
          <Full>
            <Button>Save Changes</Button>
          </Full>
        </Form>
      </Section>
    </Container>
  );
};


