// OSBBRulesPage.js
import React, { useState } from "react";
import { SelfHelpWrapper, Header, IntroText, Tabs, Tab, ContentSection, StepList } from "./styled/SelfHelpStyled";

const OSBBRulesPage = () => {
    const [activeTab, setActiveTab] = useState("livingRules");

    const renderContent = () => {
        switch (activeTab) {
            case "livingRules":
                return (
                    <ContentSection>
                        <h2>Правила проживання</h2>
                        <p>Ці правила спрямовані на комфорт і повагу між усіма мешканцями будинку.</p>
                        <StepList>
                            <li>Дотримуватися тиші з 22:00 до 08:00.</li>
                            <li>Підтримувати чистоту на сходових клітках та поверхах.</li>
                            <li>Не зберігати особисті речі в коридорах, під’їздах та на сходах.</li>
                            <li>Домашні тварини повинні бути на повідку у спільних місцях.</li>
                        </StepList>
                    </ContentSection>
                );

            case "parking":
                return (
                    <ContentSection>
                        <h2>Паркування</h2>
                        <p>Правила користування паркувальними місцями на території ОСББ.</p>
                        <StepList>
                            <li>Паркування дозволено лише у визначених зонах.</li>
                            <li>Заборонено перекривати доступ до пожежних та службових проїздів.</li>
                            <li>Не займати місця для людей з інвалідністю без відповідного дозволу.</li>
                            <li>Автомобілі на газонах та тротуарах категорично заборонені.</li>
                        </StepList>
                    </ContentSection>
                );

            case "safety":
                return (
                    <ContentSection>
                        <h2>Безпека будинку</h2>
                        <p>Правила, що допомагають запобігати небезпечним ситуаціям у будинку.</p>
                        <StepList>
                            <li>Не передавати стороннім код від домофону або ключі від під’їзду.</li>
                            <li>Стежити за справністю електроприладів у квартирі.</li>
                            <li>Не блокувати аварійні виходи та технічні проходи.</li>
                            <li>Повідомляти ОСББ про підозрілих осіб або пошкодження майна.</li>
                        </StepList>
                    </ContentSection>
                );

            case "commonAreas":
                return (
                    <ContentSection>
                        <h2>Спільні приміщення</h2>
                        <p>Правила використання місць загального користування.</p>
                        <StepList>
                            <li>Підвали, кладові та технічні приміщення використовуються лише з дозволу ОСББ.</li>
                            <li>У ліфтах заборонено перевозити великі предмети без супроводу.</li>
                            <li>Не залишати сміття або будівельні матеріали у коридорах.</li>
                            <li>Куріння у під’їздах, ліфтах і спільних зонах заборонене.</li>
                        </StepList>
                    </ContentSection>
                );

            default:
                return null;
        }
    };

    return (
        <SelfHelpWrapper>
            <Header>Правила ОСББ</Header>

            <IntroText>
                Основні правила та рекомендації для комфортного, безпечного та впорядкованого проживання в нашому будинку.
            </IntroText>

            <Tabs>
                <Tab isActive={activeTab === "livingRules"} onClick={() => setActiveTab("livingRules")}>
                    Правила проживання
                </Tab>
                <Tab isActive={activeTab === "parking"} onClick={() => setActiveTab("parking")}>
                    Паркування
                </Tab>
                <Tab isActive={activeTab === "safety"} onClick={() => setActiveTab("safety")}>
                    Безпека будинку
                </Tab>
                <Tab isActive={activeTab === "commonAreas"} onClick={() => setActiveTab("commonAreas")}>
                    Спільні приміщення
                </Tab>
            </Tabs>

            {renderContent()}
        </SelfHelpWrapper>
    );
};

export default OSBBRulesPage;
