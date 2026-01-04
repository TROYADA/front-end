// SelfHelpCoursesStyles.js
import styled from "styled-components";

export const SelfHelpWrapper = styled.div`
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    background: #f0f4f8;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

export const Header = styled.h1`
    font-size: 2rem;
    color: #2a9d8f;
    text-align: center;
    margin-bottom: 1.5rem;
`;

export const IntroText = styled.p`
    font-size: 1rem;
    color: #333;
    line-height: 1.5;
    margin-bottom: 1.5rem;
`;

export const Tabs = styled.div`
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
`;

export const Tab = styled.button`
    flex: 1;
    padding: 0.75rem;
    font-size: 1rem;
    background-color: ${(props) => (props.isActive ? "#0e7288" : "#c7eae4")};
    color: ${(props) => (props.isActive ? "#ffffff" : "#0e7288")};
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #0e7288;
        color: #ffffff;
    }
`;

export const ContentSection = styled.div`
    font-size: 1rem;
    color: #333;
    line-height: 1.5;
`;

export const StepList = styled.ul`
  padding-left: 1.5rem;
  list-style-type: disc;
  color: #0e7288;
  margin-top: 1rem;

  li {
    margin-bottom: 0.5rem;
  }
`;
