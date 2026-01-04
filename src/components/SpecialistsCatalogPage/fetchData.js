export const SET_SPECIALISTS = 'SET_SPECIALISTS';

export function setSpecialists(specialists) {
    return {
        type: SET_SPECIALISTS,
        payload: specialists
    };
}

export function fetchSpecialists() {
    return async (dispatch) => {
        try {
            // ЗАМІНЕНО: тепер запит йде на Render
            const response = await fetch('https://soul-talk-api.onrender.com/specialists/');

            // Перевірка на успішний статус відповіді
            if (!response.ok) {
                throw new Error('Помилка завантаження спеціалістів');
            }

            // Розбираємо відповідь як JSON
            const data = await response.json();

            // Викликаємо екшен для збереження даних у Store
            dispatch(setSpecialists(data));
        } catch (error) {
            console.error("Помилка завантаження спеціалістів:", error);
        }
    };
}