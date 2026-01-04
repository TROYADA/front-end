import React, { useState } from "react";
import { Container, Form, Input, ErrorMessage, Title } from "./styles";
import { Btn } from "../mainStyles";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");
        if (!formData.email || !formData.name || !formData.password) {
            setErrorMessage("Заповніть усі поля");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Паролі не співпадають");
            return;
        }
        try {
            // ЗАМІНЕНО: тепер запит йде на хмарний сервер Render
            const response = await fetch('https://soul-talk-api.onrender.com/user-register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }),
            });
            const data = await response.json();

            if (data.message !== 'Користувач успішно зареєстрований') setErrorMessage(data.message);
            else if (response.ok) {
                setSuccessMessage("Користувач успішно зареєстрований. Перенаправлення...");
                window.location.href = "/login";
            } else setErrorMessage("Сталася помилка. Спробуйте ще раз.");
        } catch (error) {
            setErrorMessage("Помилка з'єднання з сервером.");
            console.error(error);
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <Title>Реєстрація</Title>
                {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                <Input
                    type="text"
                    name="name"
                    placeholder="Ім'я"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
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
                <Input
                    type="password"
                    name="confirmPassword"
                    placeholder="Повторіть пароль"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />
                <Btn type="submit">Зареєструватися</Btn>
            </Form>
        </Container>
    );
};

export default Register;