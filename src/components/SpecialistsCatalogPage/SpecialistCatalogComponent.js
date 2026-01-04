// SpecialistCatalogPage.js
import React, {useEffect, useState} from "react";
import SpecialistCard from "./SpecialistCardComponent";
import { CatalogWrapper, Header, Filters, SpecialistList } from "../styled/SpecialistCatalogStyled";
import {useSearchParams} from "react-router-dom";

const SpecialistCatalogPage = () => {
    const [filterGender, setFilterGender] = useState("");
    const [filterExperience, setFilterExperience] = useState(0); // Мінімальний досвід роботи
    const [sort, setSort] = useState("rating");
    const [specialists, setSpecialists] = useState([]);
    const [error, setError] = useState(null);
    const [searchParams] = useSearchParams();

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const buildQueryFromSearchParams = () => {
        const params = new URLSearchParams();
        for (const [key, value] of searchParams.entries()) {
            params.append(key, value);
        }
        return params.toString();
    };

    useEffect(() => {
        // Функція для отримання даних з API
        const fetchSpecialists = async () => {
            try {
                const query = buildQueryFromSearchParams();
                // ЗАМІНЕНО: тепер посилання на Render
                const response = await fetch(`https://soul-talk-api.onrender.com/specialists/?${query}`);

                if (!response.ok) {
                    throw new Error('Помилка завантаження спеціалістів');
                }

                const data = await response.json();
                setSpecialists(data); // Зберігаємо дані у локальному стані
            } catch (error) {
                setError(error.message);
            }
        };

        fetchSpecialists(); // Виклик функції при завантаженні компонента
    }, [buildQueryFromSearchParams]);

    if (error) return <p>{error}</p>;
    const filteredPsychologists = specialists
        .filter((specialist) =>
            (filterGender === "" || specialist.gender === filterGender) &&
            specialist.experience >= filterExperience
        )
        .sort((a, b) => (sort === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)));

    return (
        <CatalogWrapper>
            <Header>Обрати спеціаліста</Header>

            <Filters>
                <select value={filterGender} onChange={(e) => setFilterGender(e.target.value)}>
                    <option value="">Обидві статі</option>
                    <option value="female">Жінка</option>
                    <option value="male">Чоловік</option>
                </select>

                <select value={filterExperience} onChange={(e) => setFilterExperience(Number(e.target.value))}>
                    <option value="0">Всі рівні досвіду</option>
                    <option value="1">1+ років</option>
                    <option value="3">3+ років</option>
                    <option value="5">5+ років</option>
                    <option value="10">10+ років</option>
                </select>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="rating">Сортувати за рейтингом</option>
                    <option value="name">Сортувати за іменем</option>
                </select>
            </Filters>

            <SpecialistList>
                {filteredPsychologists.map((specialist) => (
                    <SpecialistCard key={specialist.name} specialist={specialist}/>
                ))}
            </SpecialistList>
        </CatalogWrapper>
    );
};

export default SpecialistCatalogPage;