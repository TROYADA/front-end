import React, { useState } from "react";
import { Container, Form, Input, ErrorMessage, Title } from "./styles";
import { Btn } from "../mainStyles";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [errorMessage, setErrorMessage] = useState("");
    const [showRegisterPrompt, setShowRegisterPrompt] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setShowRegisterPrompt(false);

        try {
            // ЗАМІНЕНО: тепер запит йде на Render, а не на localhost
            const response = await fetch('https://soul-talk-api.onrender.com/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();
            if (data.message) {
                setErrorMessage(data.message);
                setShowRegisterPrompt(true);
            } else if (response.ok) {
                localStorage.setItem("userId", data.id);
                localStorage.setItem("loggedInUser", JSON.stringify(data));
                window.location.href = "/";
            } else {
                setErrorMessage("Неправильна електронна адреса або пароль");
            }
        } catch (error) {
            setErrorMessage("Помилка з'єднання з сервером.");
            console.error(error);
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Title>Вхід</Title>
                {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
                {showRegisterPrompt && (
                    <p>
                        Не знайдено обліковий запис?{" "}
                        <a href="/register">Зареєструватись</a>
                    </p>
                )}
                <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <Btn type="submit">Увійти</Btn>
                <div style={{ marginTop: '10px' }}>
                    <p>
                        Новий користувач?{" "}
                        <a href="/register">Зареєструватись</a>
                    </p>
                </div>
            </Form>
        </Container>
    );
};

export default Login;