import React, {useState} from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from "./components/Header.jsx";
import MainBlock from "./components/MainBlock.jsx";
import Footer from "./components/Footer.jsx";
import {useParams} from "react-router";

function App() {
const[hero,setHero]=useState('luke')

    return (
      <>
            <Header />
            <MainBlock hero={hero} setHero={setHero}/>
            <Footer />
      </>
    );
}

export default App;

