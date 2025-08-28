import React from 'react';
import Hero from "./Hero.jsx";
import DreamTeam from "./DreamTeam.jsx";
import FarGalaxy from "./FarGalaxy.jsx";
import {useParams} from "react-router";

const Home = ({hero,setHero}) => {
    const {heroId} = useParams();
    setHero(heroId);
    return (
        <main className="clearfix">
            <Hero heroId={hero}/>
            <DreamTeam/>
            <FarGalaxy/>
        </main>
    );
};

export default Home;