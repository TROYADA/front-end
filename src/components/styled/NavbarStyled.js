// navbarStyles.js
import styled from "styled-components";

export const Wrapper = styled.div`
    background: linear-gradient(
            to bottom,
            rgba(14, 63, 136, 0.5),
            rgba(7, 55, 66, 0)
    );
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(8px); /* Робить розмитий ефект фону */
`;

export const Nav = styled.nav`
    max-width: 1440px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: rgba(14, 85, 136, 0.8);
    border-radius: 10px;
    backdrop-filter: blur(10px);
    transition: all 0.5s ease;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
    }
`;


export const LogoWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const LogoImage = styled.img`
    width: 40px;
    height: 40px;
`;

export const Logo = styled.h1`
    font-family: 'Montserrat', sans-serif;
    font-weight: bold;
    font-size: 1.8rem;
    color: #ffffff;
    margin: 0;

    span {
        font-size: 0.8rem;
        display: block;
        color: #c7eae4; /* Світліший бірюзовий */
    }
`;

export const NavLinksWrapper = styled.div`
    display: flex;
    justify-content: center; /* Центруємо посилання */
    flex: 1; /* Займає доступний простір між логотипом і меню */
`;

export const NavLinks = styled.div`
    display: flex;
    gap: 2rem;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 0.5rem;
        width: 100%;
    }
`;

export const NavLink = styled.a`
  text-decoration: none;
  color: #c7eae4; /* Світліший бірюзовий */
  font-size: 1.1rem;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: #ffffff;
  }

  @media (max-width: 768px) {
    width: 100%;
    text-align: left;
  }
`;

export const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: #c7eae4;
    font-size: 1.2rem;
    transition: color 0.3s ease;

    &:hover {
      color: #ffffff;
    }
  }
`;
