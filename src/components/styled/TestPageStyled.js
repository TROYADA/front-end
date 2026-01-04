// TestPageStyles.js
import styled from "styled-components";

export const TestWrapper = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
  background: #f0f4f8;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

export const Header = styled.h1`
  font-size: 2rem;
  color: #0e7288;
  text-align: center;
  margin-bottom: 1.5rem;
`;

export const Question = styled.p`
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 1rem;
`;

export const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const Option = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  color: #333;

  input[type="radio"] {
    accent-color: #0e7288;
  }
`;

export const SubmitButton = styled.button`
  display: block;
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  color: #ffffff;
  background-color: #0e7288;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #2a9d8f;
  }
`;
