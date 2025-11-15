import React from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Footer from "../../components/common/Footer";
import { Link } from "react-router-dom";
import News_Coponent from "../../components/news";
import World_news_component from "../../components/world-news";

function World() {

    return (
        <>
            <Title title="World | Araciyal.com">
                <Navbar />
                <div className="News-route-cotainer p-3">
                    <div className="container">
                        <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / உலகம்</h4>
                    </div>
                </div>

                <World_news_component />

                <Footer />
            </Title>
        </>
    )
}

export default World;