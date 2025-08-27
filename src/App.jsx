import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from "./components/Header.jsx";
import MainBlock from "./components/MainBlock.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <BrowserRouter>
            <Header />
            <MainBlock />
            <Footer />
        </BrowserRouter>
    );
}

export default App;

