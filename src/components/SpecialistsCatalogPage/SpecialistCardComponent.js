// SpecialistCard.js
import React, { useState } from "react";
import {
    SpecialistCardWrapper,
    ImageWrapper,
    SpecialistInfo,
    Name,
    Specialty,
    Rating,
    ReviewsWrapper,
    ReviewsContainer,
    Review,
    ReviewHeader,
    ReviewAuthor,
    ReviewRating,
    Button,
    ScrollLeftButton,
    ScrollRightButton,
} from "../styled/SpecialistCardStyled";
import {Link} from "react-router-dom";

const SpecialistCard = ({ specialist }) => {
    const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

    const handleScrollLeft = () => {
        setCurrentReviewIndex((prevIndex) =>
            prevIndex > 0 ? prevIndex - 1 : specialist.reviews.length - 1
        );
    };

    const handleScrollRight = () => {
        setCurrentReviewIndex((prevIndex) =>
            prevIndex < specialist.reviews.length - 1 ? prevIndex + 1 : 0
        );
    };

    return (
        <SpecialistCardWrapper>
            <ImageWrapper>
                <img src={specialist.profile_image_url} alt={specialist.name} />
            </ImageWrapper>
            <SpecialistInfo>
                <Name>{specialist.name}</Name>
                <Specialty>{specialist.specialization}</Specialty>
                <Rating>Рейтинг: {specialist.rating} ⭐</Rating>
                <Link to={`/specialist/${specialist.id}`}>
                    <Button>Перейти на сторінку спеціаліста</Button>
                </Link>
            </SpecialistInfo>
            <ReviewsWrapper>
                <ScrollLeftButton onClick={handleScrollLeft}>{"<"}</ScrollLeftButton>
                <ReviewsContainer style={{ transform: `translateX(-${currentReviewIndex * 260}px)` }}>
                    {specialist.reviews?.map((review, index) => (
                        <Review key={index}>
                            <ReviewHeader>
                                <ReviewAuthor>{review.author}</ReviewAuthor>
                            </ReviewHeader>
                            <p>{review.text}</p>
                            <ReviewRating>Оцінка: {review.rating} ⭐</ReviewRating>
                        </Review>
                    ))}
                </ReviewsContainer>
                <ScrollRightButton onClick={handleScrollRight}>{">"}</ScrollRightButton>
            </ReviewsWrapper>
        </SpecialistCardWrapper>
    );
};

export default SpecialistCard;
