import { useState, useEffect } from "react";
import './index.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faCalendar, faHeart, faShoppingCart, faBars } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faYoutube, faInstagram, faLinkedinIn, faTwitter } from '@fortawesome/free-brands-svg-icons';
import Brand_Logo from '../../../assets/Images/arasiyal-logo.png';
import { NavLink } from "react-router-dom";
function Navbar() {
    const [currentDate, setCurrentDate] = useState("");
    const [time, setTime] = useState("");

    // set date,

    useEffect(() => {
        const updateDate = () => {
            const today = new Date();
            const options = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
            setCurrentDate(today.toLocaleDateString("en-US", options));
        };

        updateDate();
    }, []);

    // set time,

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const formattedTime = now.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
            });
            setTime(formattedTime);
        };

        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div class="navbar-message navbar-first-container p-2">
                <div class="container">
                    <div className="row">
                        <div className="col-md-7 col-lg-6 text-start">
                            <span className="me-3 first-nav-p"> <FontAwesomeIcon icon={faCalendar} />  {currentDate}</span>
                        </div>
                        <div className="col-md-5 col-lg-6 text-end">
                            <span>
                                {time} |
                            </span>
                            <span>
                                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="footer-icon-name-1">
                                    <FontAwesomeIcon icon={faFacebookF} className="facebook-icon social-icon" />
                                </a>
                            </span>
                            <span>
                                <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="footer-icon-name">
                                    <FontAwesomeIcon icon={faTwitter} className="twitter-icon social-icon" />
                                </a>
                            </span>
                            <span>
                                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="footer-icon-name">
                                    <FontAwesomeIcon icon={faInstagram} className="instagram-icon social-icon" /></a>
                            </span>
                            <span>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-icon-name">
                                    <FontAwesomeIcon icon={faLinkedinIn} className="youtube-icon social-icon" />
                                </a>
                            </span>
                            <span>
                                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="footer-icon-name">
                                    <FontAwesomeIcon icon={faYoutube} className="youtube-icon social-icon" />
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <nav class="navbar navbar-expand-lg navbar-main-container sticky-top">
                <div class="container container-fluid">
                    <div class="">
                        <NavLink class="navbar-brand" to={'/'}>
                            <img src={Brand_Logo} alt="Brand-Logo" className="navbar-logo" />
                        </NavLink>
                    </div>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav ms-auto gap-3">
                            <li class="nav-item">
                                <NavLink to={'/'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">முகப்பு </span>
                                </NavLink>
                            </li>

                            <li class="nav-item">
                                <NavLink to={'/News'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">செய்திகள் </span>
                                </NavLink>
                            </li>

                            <li class="nav-item">
                                <NavLink to={'/News-videos'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">வீடியோ </span>
                                </NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to={'/TamilNadu-news'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">தமிழகம் </span>
                                </NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to={'/India-news'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">இந்தியா </span>
                                </NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to={'/World-news'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">உலகம் </span>
                                </NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to={'/Sports-news'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">விளையாட்டு </span>
                                </NavLink>
                            </li>
                            <li class="nav-item">
                                <NavLink to={'/Contact-us'}   className={({ isActive }) => `nav-item-alter-1 ${isActive ? 'active-black' : ''}`}  >
                                    <span class="nav-link nav-item-alter">தொடர்பு கொள்க </span>
                                </NavLink>
                            </li>
                        </ul>
                        {/* <div class="d-flex align-items-center gap-3">
                            <a class="nav-link nav-item-alter" href="#">
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                            </a>
                            <a class="nav-link nav-item-alter" href="#">
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="7" r="4"></circle>
                                    <path d="M5.5 20.5c0-3.1 3.6-5.5 6.5-5.5s6.5 2.4 6.5 5.5"></path>
                                </svg>
                            </a>
                        </div> */}
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;
