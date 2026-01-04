// MainBanners.js
import React from "react";
import { BannerWrapper, Banner } from "../styled/BannerStyled";

const MainBanners = () => {
    return (
        <BannerWrapper>
            <Banner bgColor="#0e7288">
                <h2>Пройти тестування</h2>
                <p>Для мешканців ОССБ.</p>
                <a href="/activity">
                    <button>Пройти тестування</button>
                </a>
            </Banner>
            <Banner bgColor="#2a9d8f">
                <h2>Важлива інформація</h2>
                <p>Дізнайтеся, основні правила та положення нашого будинку.</p>
                <a href="/self-help-courses">
                    <button>Важлива інформація</button>
                </a>
            </Banner>
        </BannerWrapper>
    );
};

export default MainBanners;
