import styled from "styled-components";

export const MainPageWrapper = styled.div`
    .mainContainer {
        margin: 0 auto;
        max-width: 1440px;
        display: flex;
        flex-direction: column;
        padding: 2rem;
        background: #ffffff;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .header {
        text-align: center;
        margin-bottom: 2rem;
        color: #1d3557;
    }
    
    .intro {
        margin: 0 auto;
    }

    .psychologistsContainer {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
    }

    .psychologistCard {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 1.5rem;
        text-align: center;
        transition: transform 0.3s;

        &:hover {
            transform: translateY(-5px);
        }
    }

    .psychologistImage {
        width: 100%;
        height: 300px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 1rem;
    }

    .psychologistName {
        font-size: 1.2rem;
        font-weight: bold;
        color: #333;
    }

    .specialization {
        color: #6c757d;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }

    .contactButton {
        background: #0056b3;
        color: #fff;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 5px;
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
            background: #004494;
        }
    }
`;
