// BannerStyles.js
import styled from "styled-components";

export const BannerWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  margin: 2rem auto;
  max-width: 1240px;
  padding: 0 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Banner = styled.div`
  flex: 1;
  background: ${(props) => props.bgColor || '#0e7288'};
  border-radius: 12px;
  padding: 2rem;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h2 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }

  button {
    background: #ffffff;
    color: ${(props) => props.bgColor || '#0e7288'};
    border: none;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease;

    &:hover {
      background: #c7eae4;
      color: #0e7288;
    }
  }
`;
