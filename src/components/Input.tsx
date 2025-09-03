import React from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  fullWidth?: boolean;
}

const InputContainer = styled.div<{ fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${theme.colors.text};
`;

const StyledInput = styled.input<{ error?: string }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${({ error }) => error ? theme.colors.primary : theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  background-color: ${theme.colors.buttonBlock};
  color: ${theme.colors.text};
  font-size: 16px;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${theme.colors.secondary};
  }

  &:focus {
    border-color: ${theme.colors.primary};
    outline: none;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.span`
  font-size: 14px;
  color: ${theme.colors.primary};
`;

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = 'text',
  name,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  fullWidth = false,
  ...props
}) => {
  return (
    <InputContainer fullWidth={fullWidth}>
      {label && (
        <Label>
          {label}
          {required && <span style={{ color: theme.colors.primary }}> *</span>}
        </Label>
      )}
      <StyledInput
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        error={error}
        disabled={disabled}
        required={required}
        {...props}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </InputContainer>
  );
};
