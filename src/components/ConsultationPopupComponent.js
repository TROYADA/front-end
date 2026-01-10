import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const PopupOverlay = styled.div`
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-color: rgba(0, 0, 0, 0.6);
display: flex;
justify-content: center;
align-items: center;
z-index: 1000;
`;

const PopupContent = styled.div`
background-color: #f9f9f9;
padding: 30px;
border-radius: 12px;
max-width: 600px;
width: 100%;
box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

const PopupHeader = styled.h2`
display: flex;
justify-content: space-between;
margin-top: 0;
font-size: 24px;
:first-child {
    white-space: nowrap;
}
color: #333;
text-align: center;
`;

const Input = styled.input`
width: 100%;
margin-bottom: 15px;
padding: 12px;
border: 1px solid #ccc;
border-radius: 8px;
font-size: 16px;
transition: border-color 0.3s;

&:focus {
    border-color: #0088cc;
    outline: none;
}
`;

const TextArea = styled.textarea`
width: 100%;
margin: 15px 0;
padding: 12px;
border: 1px solid #ccc;
border-radius: 8px;
font-size: 16px;
transition: border-color 0.3s;
resize: vertical;

&:focus {
    border-color: #0088cc;
    outline: none;
}
`;

const Button = styled.button`
background-color: ${props => (props.disabled ? '#ccc' : '#0088cc')};
color: white;
padding: 12px 25px;
border: none;
border-radius: 8px;
cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
font-size: 16px;
margin-top: 15px;
width: 100%;
transition: background-color 0.3s;
&:hover {
    background-color: ${props => (props.disabled ? '#ccc' : '#006fa1')};
}
&:not(:last-child) {
    margin-bottom: 10px;
}
`;

const ConsultationPopup = ({ onClose, specialist }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [comment, setComment] = useState('');
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            setUserId(storedUserId);
        }
    }, []);

    const isFormValid = email.trim() !== '';

    const handleSubmit = async () => {
        const payload = {
            userId,
            specialistId: specialist.id,
            comment,
        };

        try {
            const response = await fetch('https://soul-talk-api.onrender.com/add-appointment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert('Запис успішно створено!');
                onClose();
            } else {
                alert('Сталася помилка.');
            }
        } catch (error) {
            console.error(error);
            alert('Помилка з\'єднання з сервером.');
        }
    };

    return (
    <PopupOverlay onClick={onClose}>
        <PopupContent onClick={(e) => e.stopPropagation()}>
            <PopupHeader>Записатися на консультацію</PopupHeader>
            
            <Input
                type="text"
                placeholder="Ім'я"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <TextArea
                placeholder="Коментар (опціонально)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />

            <Button onClick={handleSubmit} disabled={!isFormValid}>
                Записатися
            </Button>
        </PopupContent>
    </PopupOverlay>
);
};

export default ConsultationPopup;
