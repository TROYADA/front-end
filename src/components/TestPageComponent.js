import React, { useState } from "react";
import { TestWrapper, Header, Question, Options, Option, SubmitButton } from "./styled/TestPageStyled";
import { questions } from "../constants/testQuestions";

const TestPage = () => {
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false); // Стан для завантаження
    const [error, setError] = useState(null); // Стан для помилок

    // Обробка зміни відповіді
    const handleChange = (e) => {
        setAnswers({
            ...answers,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        // Форматування даних для бекенда
        const formattedAnswers = questions.reduce((acc, question) => {
            acc[question.id] = answers[question.id] || "";
            return acc;
        }, {});

        try {
            const response = await fetch("https://soul-talk-api.onrender.com/submit-test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formattedAnswers),
            });

            if (!response.ok) {
                throw new Error("Помилка сервера при обробці тесту");
            }

            const data = await response.json();
            setResult(data);
        } catch (error) {
            setError(error.message || "Щось пішло не так");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <TestWrapper>
            <Header>Тест для мешканців ОСББ</Header>
            <form onSubmit={handleSubmit}>
                {questions.map((q) => (
                    <div key={q.id}>
                        <Question>{q.text}</Question>
                        <Options>
                            {q.options.map((option) => (
                                <Option key={option}>
                                    <input
                                        type="radio"
                                        name={q.id}
                                        value={option}
                                        checked={answers[q.id] === option}
                                        onChange={handleChange}
                                    />
                                    {option}
                                </Option>
                            ))}
                        </Options>
                    </div>
                ))}
                <SubmitButton type="submit" disabled={isLoading}>
                    {isLoading ? "Завантаження..." : "Завершити тестування"}
                </SubmitButton>
            </form>

            {error && <div style={{ color: "red" }}>Помилка: {error}</div>}

            {result && (
                <div>
                    <h3>Дякуємо за відповідь!</h3>
                    <p>{result.message}</p>
                </div>
            )}
        </TestWrapper>
    );
};

export default TestPage;