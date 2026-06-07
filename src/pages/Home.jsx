import React from 'react';
import Landing from "../components/Landing.jsx";
import { TabsDemo } from "../components/TabsDemo.jsx";
import { MarqueeDemo } from "../components/MarqueeDemo.js";
import { FeaturesSectionDemo } from "../components/FeaturesSectionDemo.jsx";
import { PointerHighlightDemo } from "../components/PointerHighlightDemo.jsx";
import Choice from "../components/Choice.jsx";

const Home = () => {
    return (
        <>
            <Landing />
            <PointerHighlightDemo />
            <Choice />
            <TabsDemo />

            <br />
            <br />
            <br />
            <br />
            <br />
            <br/>

            <FeaturesSectionDemo />
            <MarqueeDemo />
        </>
    );
};
// hah
export default Home;