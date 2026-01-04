// SpecialistCardStyles.js
import styled from "styled-components";

export const SpecialistCardWrapper = styled.div`
    display: flex;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    margin-bottom: 1.5rem;
`;

export const ImageWrapper = styled.div`
    width: 200px;
    height: 200px;
    background: #f0f0f0;
    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
    }
`;

export const SpecialistInfo = styled.div`
    padding: 1rem;
    flex: 1;
    min-width: 250px;
`;

export const Name = styled.h2`
    font-size: 1.2rem;
    color: #0e7288;
    margin: 0;
`;

export const Specialty = styled.p`
    font-size: 1rem;
    color: #666;
    margin: 0.5rem 0;
`;

export const Rating = styled.div`
    display: inline-block;
    background-color: #e0f7fa;
    color: #00796b;
    padding: 0.25rem 0.5rem;
    border-radius: 5px;
    font-weight: bold;
    font-size: 1rem;
`;

export const ReviewsWrapper = styled.div`
    display: flex;
    align-items: center;
    width: 900px;
    overflow: hidden;
    background: #f5f7fa;
    border-left: 1px solid #ddd;
    position: relative;
`;

export const ReviewsContainer = styled.div`
    display: flex;
    transition: transform 0.3s ease;
`;

export const Review = styled.div`
    background: #ffffff;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    font-size: 0.9rem;
    color: #333;
    min-width: 240px;
    margin: 0 5px;
    display: flex;
    flex-direction: column;
    align-items: start;
`;

export const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
`;


export const ReviewAuthor = styled.span`
  font-size: 0.9rem;
  font-weight: bold;
  color: #0e7288;
`;

export const ReviewRating = styled.div`
  font-size: 0.8rem;
  color: #ffc107;
  margin-top: 0.5rem;
`;

export const Button = styled.button`
    width: 100%;
    padding: 0.75rem;
    font-size: 1rem;
    color: #ffffff;
    background: #0e7288;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 1rem;
    transition: background-color 0.3s ease;

    &:hover {
        background: #00796b;
    }
`;

export const ScrollButton = styled.button`
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #0e7288;
    cursor: pointer;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
    padding: 0 0.5rem;
    &:hover {
        color: #00796b;
    }
`;

export const ScrollLeftButton = styled(ScrollButton)`
    left: 0;
`;

export const ScrollRightButton = styled(ScrollButton)`
    right: 0;
`;
