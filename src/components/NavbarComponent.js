// Navbar.js
import React from "react";
import { Nav, Logo, NavLinks, NavLink, Wrapper, LogoWrapper, NavLinksWrapper, LogoImage, SocialIcons } from "./styled/NavbarStyled";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa"; // Для іконок соціальних мереж
import LogoSrc from './icons/logo.png';

const Navbar = () => {
    return (
        <Wrapper>
            <Nav>
                <LogoWrapper>
                    <LogoImage src={LogoSrc} alt="Логотип" />
                    <Logo>
                        ОСББ
                        <span>мешканців будинку</span>
                    </Logo>
                </LogoWrapper>
                <NavLinksWrapper>
                    <NavLinks>
                        <NavLink href="/">Головна сторінка</NavLink>
                        <NavLink href="/activity">Пройти тестування</NavLink>
                        <NavLink href="/specialist-catalog">Обрати спеціаліста</NavLink>
                        <NavLink href="/login">Вхід/Реєстрація</NavLink>
                    </NavLinks>
                </NavLinksWrapper>
                <SocialIcons>
                    <a href="https://facebook.com">
                        <FaFacebook />
                    </a>
                    <a href="https://instagram.com">
                        <FaInstagram />
                    </a>
                    <a href="https://youtube.com">
                        <FaYoutube />
                    </a>
                </SocialIcons>
            </Nav>
        </Wrapper>
    );
};

export default Navbar;
