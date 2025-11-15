import React from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Footer from "../../components/common/Footer";
import News_Coponent from "../../components/news";
import { Link } from "react-router-dom";
import Sports_news_component from "../../components/Sports";

function Sports_News() {

    return (
        <>
            <Title title="News | Araciyal.com">
                <Navbar />
                <div className="News-route-cotainer p-3">
                    <div className="container">
                        <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / விளையாட்டு</h4>
                    </div>
                </div>
                <Sports_news_component />
                <Footer />
            </Title>
        </>
    )
}

export default Sports_News;