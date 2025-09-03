import React from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme';

interface CardProps {
  children: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
}

const StyledCard = styled.div<CardProps>`
  background-color: ${theme.colors.buttonBlock};
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid ${theme.colors.gray[700]};
  padding: ${({ padding }) => {
    switch (padding) {
      case 'sm': return theme.spacing.md;
      case 'lg': return theme.spacing.xl;
      default: return theme.spacing.lg;
    }
  }};
  transition: all 0.2s ease;
  cursor: ${({ onClick }) => onClick ? 'pointer' : 'default'};

  ${({ hover, onClick }) => (hover || onClick) && `
    &:hover {
      border-color: ${theme.colors.gray[500]};
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.lg};
    }
  `}
`;

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'md',
  hover = false,
  onClick,
  ...props
}) => {
  return (
    <StyledCard
      padding={padding}
      hover={hover}
      onClick={onClick}
      {...props}
    >
      {children}
    </StyledCard>
  );
};
