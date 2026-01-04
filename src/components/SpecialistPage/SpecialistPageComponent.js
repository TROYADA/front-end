import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    PageWrapper, Header, SpecialistInfoWrapper, ImageWrapper, SpecialistDetails,
    Specialty, ScheduleSection, ReviewsWrapper, Review, Author, Button,
} from "../styled/SpecialistPageStyled";
import ConsultationPopup from "../ConsultationPopupComponent";

const SpecialistPage = () => {
    const { id } = useParams();
    const [specialists, setSpecialists] = useState([]);
    const [error, setError] = useState(null);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            try {
                // Твоє нове посилання на Render
                const response = await fetch('https://soul-talk-api.onrender.com/specialists/');
                if (!response.ok) throw new Error('Помилка завантаження спеціалістів');

                const data = await response.json();
                if (isMounted) {
                    setSpecialists(data);
                }

            } catch (error) {
                if (isMounted) {
                    setError(error.message);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (error) return <p>{error}</p>;

    const specialist = specialists.find((specialist) => specialist.id === parseInt(id));
    if (!specialist) {
        return <p>Спеціаліст не знайдений</p>;
    }

    const handleOpenPopup = () => {
        setShowPopup(true);
    };

    const handleClosePopup = () => {
        setShowPopup(false);
    };

    const handleAppointmentSubmit = (date) => {
        console.log("Обрана дата:", date);
    };

    return (
        <PageWrapper>
            <Header>{specialist.name}</Header>

            <SpecialistInfoWrapper>
                <ImageWrapper>
                    <img src={specialist.profile_image_url} alt={specialist.name} />
                </ImageWrapper>

                <SpecialistDetails>
                    <Specialty>{specialist.specialization}</Specialty>
                    <p>Досвід роботи: {specialist.experience} років</p>
                </SpecialistDetails>
            </SpecialistInfoWrapper>

            <Button onClick={handleOpenPopup}>Записатися на консультацію</Button>

            <ScheduleSection>
                <h3>Графік роботи: {specialist.schedule}</h3>
            </ScheduleSection>

            {showPopup && (
                <ConsultationPopup
                    onClose={handleClosePopup}
                    onSubmit={handleAppointmentSubmit}
                    specialist={specialist}
                />
            )}

            <ReviewsWrapper>
                <h3>Відгуки про спеціаліста</h3>
                {specialist.reviews && specialist.reviews.map((review, index) => (
                    <Review key={index}>
                        <Author>{review.author}</Author>
                        <p>{review.text}</p>
                        <p>Оцінка: {review.rating} ⭐</p>
                    </Review>
                ))}
            </ReviewsWrapper>
        </PageWrapper>
    );
};

export default SpecialistPage;