import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Form = styled.form`
  background-color: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: rgba(0, 0, 0, 0.1) 1px 1px 20px 6px;
  max-width: 400px;
  margin-top: 100px;

  @media (max-width: 480px) {
    width: 90%;
  }
`;

export const Input = styled.input`
  margin-bottom: 1rem;
  width: 100%;
  background-color: rgb(243, 250, 253);
  color: black;
  font-size: 18px;
  border: none;
  box-sizing: border-box;
  padding: 10px;
  border-radius: 20px;

  :active, :hover, :focus {
    outline: 0;
    outline-offset: 0;
  }
`;

export const ErrorMessage = styled.p`
  color: red;
  margin-bottom: 1rem;
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 1.5rem;
  font-weight: 500;
`;
