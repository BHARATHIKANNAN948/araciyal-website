import React, { useState, useEffect, useRef } from "react";
import './index.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapLocationDot, faLocationDot, faCirclePlus, faCompass } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Contact_Us() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="News-route-cotainer p-3">
                <div className="container">
                    <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / தொடர்பு கொள்க</h4>
                </div>
            </div>
            <div className="container">
                <div className="mt-2 about-us-header">
                    <h4 className="trending-news-header">We are here to help you</h4>
                    <p className="trending-news-header-underline"></p>
                </div>
                <p className="contact-us-p">
                    Contact our team is happy to answer your news questions.
                    Fill out the form and we’ll be in touch as soon as possible.
                </p>
                <div className="row mt-4">
                    <div className="col-md-4 border-start border-end">
                        <FontAwesomeIcon icon={faPhone} className="contact-us-icons" />
                        <p className="contact-us-icon-contet">+91 9841042540</p>
                    </div>
                    <div className="col-md-4 border-end">
                        <FontAwesomeIcon icon={faEnvelope} className="contact-us-icons" />
                        <p className="contact-us-icon-contet">araciyal@gmail.com</p>
                    </div>
                    <div className="col-md-4 border-end">
                        <FontAwesomeIcon icon={faMapLocationDot} className="contact-us-icons" />
                        <p className="contact-us-icon-contet">Chennai,Tamil Nadu</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact_Us;
