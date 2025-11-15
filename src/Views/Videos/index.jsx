import React from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Footer from "../../components/common/Footer";
import { Link } from "react-router-dom";
import News_Coponent from "../../components/news";
import Video_News from "../../components/Video-news";

function Videos() {

    return (
        <>
            <Title title="Videos | Araciyal.com">
                <Navbar />
                <div className="News-route-cotainer p-3">
                    <div className="container">
                        <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / வீடியோ</h4>
                    </div>
                </div>
                <Video_News/>
                <Footer />
            </Title>
        </>
    )
}

export default Videos;