import styled from 'styled-components';

export const FilterWrapper = styled.div`
  margin-bottom: 16px;
`;

export const FilterLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
`;

export const FilterInput = styled.input`
  padding: 9px 12px;
  font-size: 15px;
  border: 1px solid #9ca3af;
  border-radius: 6px;
  background-color: #ffffff;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;
