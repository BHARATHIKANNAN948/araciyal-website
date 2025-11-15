import React from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Footer from "../../components/common/Footer";
import { Link } from "react-router-dom";
import News_Coponent from "../../components/news";
import India_news_component from "../../components/india-news";

function India() {

    return (
        <>
            <Title title="India | Araciyal.com">
                <Navbar />
                <div className="News-route-cotainer p-3">
                    <div className="container">
                        <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / இந்தியா</h4>
                    </div>
                </div>
                <India_news_component/>

                <Footer />
            </Title>
        </>
    )
}

export default India;