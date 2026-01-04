// SpecialistCatalogStyles.js
import styled from "styled-components";

export const CatalogWrapper = styled.div`
    max-width: 1440px;
    margin: 2rem auto;
    padding: 2rem;
`;

export const Header = styled.h1`
    font-size: 2rem;
    color: #2a9d8f;
    text-align: center;
    margin-bottom: 1.5rem;
`;

export const Filters = styled.div`
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    justify-content: center;

    select {
        padding: 0.5rem;
        font-size: 1rem;
        border-radius: 8px;
        border: 1px solid #ddd;
    }
`;

export const SpecialistList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;
