import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainPageComponent from './components/MainPage/MainPageComponent';
import NotFound from './components/NotFound';
import Navbar from "./components/NavbarComponent";
import TestPageComponent from "./components/TestPageComponent";
import OSBBRulesComponent from "./components/OSBBRulesComponent";
import SpecialistCatalogComponent from "./components/SpecialistsCatalogPage/SpecialistCatalogComponent";
import SpecialistPageComponent from "./components/SpecialistPage/SpecialistPageComponent";
import Register from "./components/Register/RegisterComponent";
import Login from "./components/Register/LoginComponent";

const App = () => (
    <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<MainPageComponent />} />
            <Route path="/activity" element={<TestPageComponent />} />
            <Route path="/self-help-courses" element={<OSBBRulesComponent />} />
            <Route path="/specialist-catalog" element={<SpecialistCatalogComponent />} />
            <Route path="/specialist/:id" element={<SpecialistPageComponent />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </BrowserRouter>
);

export default App;
