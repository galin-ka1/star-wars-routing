import React from 'react';
import Home from "./Home.jsx";
import AboutMe from "./AboutMe.jsx";
import StarWars from "./StarWars.jsx";
import Contact from "./Contact.jsx";
import EmailMe from "./EmailMe.jsx";
import { Route, Routes } from 'react-router';
import { navItems } from "../utils/constants.jsx";

const MainBlock = ({ hero, setHero }) => {
    return (
        <Routes>
            {['/', `${navItems[0].route}/:heroId`, `${navItems[0].route}`].map(p =>
                <Route key={p} path={p} element={<Home hero={hero} setHero={setHero} />} />
            )}
            <Route path={`${navItems[1].route}`} element={<AboutMe />} />
            <Route path={`${navItems[2].route}`} element={<StarWars />} />
            <Route path={`${navItems[3].route}`} element={<Contact />} />
            <Route path={`${navItems[4].route}`} element={<EmailMe />} />
            <Route path="*" element={<h1>ERROR!</h1>} />
        </Routes>
    );
};

export default MainBlock;

