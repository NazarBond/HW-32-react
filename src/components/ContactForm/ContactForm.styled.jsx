import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #ffffff;
`;

export const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
`;

export const Input = styled.input`
  padding: 9px 12px;
  font-size: 15px;
  border: 1px solid #9ca3af;
  border-radius: 6px;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

export const SubmitButton = styled.button`
  padding: 10px 16px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background-color: #2563eb;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: #1d4ed8;
  }
`;
