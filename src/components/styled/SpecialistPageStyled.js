// SpecialistPageStyles.js
import styled from "styled-components";

export const PageWrapper = styled.div`
  max-width: 1440px;
  margin: 2rem auto;
  padding: 2rem;
  background: #f5f7fa;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const Header = styled.h1`
  font-size: 2.5rem;
  color: #0e7288;
  margin-bottom: 1rem;
`;

export const SpecialistInfoWrapper = styled.div`
  display: flex;
  gap: 1rem;
  align-items: start;
`;

export const ImageWrapper = styled.div`
  width: 150px;
  height: 150px;
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const SpecialistDetails = styled.div`
  flex: 1;
`;

export const Specialty = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 1rem;
`;

export const RatingSection = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background: #ffffff;
  border-radius: 8px;
  text-align: center;
  font-size: 1.5rem;
  color: #00796b;
  border: 1px solid #ddd;
`;

export const ScheduleSection = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: #ffffff;
  border-radius: 8px;
  font-size: 1rem;
  color: #333;
`;

export const ReviewsWrapper = styled.div`
  margin-top: 1.5rem;
`;

export const Review = styled.div`
  background: #ffffff;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const Author = styled.div`
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: #0e7288;
`;

export const Button = styled.button`
  margin-top: 1.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1.2rem;
  color: #ffffff;
  background: #0e7288;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background: #00796b;
  }
`;
