import React, {useState} from "react";
import { MainPageWrapper } from "../styled/MainPageStyled";
import MainBanners from "./BannersComponent";
import { psychologists } from "../../constants/specialist";
import ConsultationPopup from "../ConsultationPopupComponent";
import {Button} from "../styled/SpecialistPageStyled";

const MainPage = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [selectedPsychologist, setSelectedPsychologist] = useState(null);

    const handleOpenPopup = (psychologist) => {
        setSelectedPsychologist(psychologist);
        setShowPopup(true);
    };

    const handleClosePopup = () => setShowPopup(false);

    const handleAppointmentSubmit = (date) => {
        console.log("Обрана дата:", date);
    };
    return (
        <MainPageWrapper>
            <div className="mainContainer">
                <h1 className="header">Ласкаво просимо до сайту ОСББ Грушевського 92</h1>
                <p className="intro">
                    Платформа для жителів будинку
                </p>
                <MainBanners />
                <div className="psychologistsContainer">
                    {psychologists.slice(0,5).map((psychologist, index) => (
                        <div className="psychologistCard" key={index}>
                            <img
                                src={psychologist.image}
                                alt={psychologist.name}
                                className="psychologistImage"
                            />
                            <h2 className="psychologistName">{psychologist.name}</h2>
                            <p className="specialization">{psychologist.specialization}</p>
                            <Button className="contactButton" onClick={() => handleOpenPopup(psychologist)}>Зв'язатись</Button>
                        </div>
                    ))}
                    {showPopup && selectedPsychologist && (
                        <ConsultationPopup
                            onClose={handleClosePopup}
                            onSubmit={handleAppointmentSubmit}
                            specialist={selectedPsychologist}
                        />
                    )}
                </div>
            </div>
        </MainPageWrapper>
    );
};

export default MainPage;
