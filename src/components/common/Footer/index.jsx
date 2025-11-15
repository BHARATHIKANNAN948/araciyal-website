import React, { useState, useEffect } from "react";
import "./index.css";
import logo1 from "../../../assets/Images/arasiyal-logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPodcast,
  faPhoneVolume,
  faEnvelope,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Image1 from "../../../assets/Images/week-1.jpg";
import Advertisment from "../../home/Advsment";
import { toast } from "react-toastify";
import { environment } from "../../environment/environment";
import { NewsListTamilnadu, PopularNews } from "../../service/apiserver";
import Loading from "../../common/Loading";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";

function Footer() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [popularnews, setPopularNews] = useState([]);
  const [recentnews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const navigate = useNavigate();
  // recent news,
  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const filters = {
        date: "",
        news_speciality_id: 6,
        tag: "",
        subcategory_id: "",
        category_id: 1,
      };
      try {
        const responseData = await PopularNews(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setRecentNews(responseData.result.newsData);
          } else {
            // toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          // toast.error("An error occurred while fetching the product list.");
        }
      } finally {
        if (!multiTimeApiCall) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      multiTimeApiCall = true;
    };
  }, []);

  const [expanded, setExpanded] = useState({});

  const toggleContent = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // const formatDate = (dateString) => {
  //   const date = new Date(dateString);
  //   const now = new Date();
  //   const diffInSeconds = Math.floor((now - date) / 1000);
  //   const diffInMinutes = Math.floor(diffInSeconds / 60);
  //   const diffInHours = Math.floor(diffInMinutes / 60);
  //   const diffInDays = Math.floor(diffInHours / 24);

  //   if (diffInMinutes < 60) {
  //     return `${diffInMinutes} minute${
  //       diffInMinutes === 1 ? "" : "s"
  //     } ago, ${date.getFullYear()}`;
  //   } else if (diffInHours < 24) {
  //     return `${diffInHours} hour${
  //       diffInHours === 1 ? "" : "s"
  //     } ago, ${date.getFullYear()}`;
  //   }
  //   return `${diffInDays} day${
  //     diffInDays === 1 ? "" : "s"
  //   } ago, ${date.getFullYear()}`;
  // };
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInSeconds < 60) {
      return `Just now`;
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${
        diffInMinutes === 1 ? "" : "s"
      } ago, ${date.getFullYear()}`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${
        diffInHours === 1 ? "" : "s"
      } ago, ${date.getFullYear()}`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${
        diffInDays === 1 ? "" : "s"
      } ago, ${date.getFullYear()}`;
    } else {
      const options = { year: "numeric", month: "long", day: "numeric" };
      return date.toLocaleDateString(undefined, options);
    }
  };

  const handleItemClick = (item) => {
    localStorage.setItem("categoryId", item.news_id);
    navigate(`/Category-list/${item.news_id}`, {
      state: { itemDetails: item },
    });
  };

  return (
    <>
      <footer class="text-white py-4 footer-main-container mt-4">
        <div class="container">
          <div class="row text-start">
            <div class="col-md-5">
              {/* {recentnews.length > 0 && ( */}
              <>
                <h6 className="footer-header-content">Recent News</h6>
                <p className="footer-header-ul"></p>
                {recentnews.length === 0 ? (
                  <div className="container text-center py-5">
                    {/* <img src={No_Data_Found} alt="no-data-found" height="300" /> */}
                    <p className="no-data-class mt-2">
                      "Silence on set! New content coming soon."
                    </p>
                  </div>
                ) : (
                  recentnews.slice(0, 3).map((value, index) => (
                    <div className="row border-top p-2" key={index}>
                      <div className="col-md-4">
                        <div className="card border-0">
                          <img
                            src={
                              value.path ? `${API_BASE_URL}${value.path}` : "bk"
                            }
                            alt="productname"
                            className="product-image"
                          />
                        </div>
                      </div>
                      <div className="col-md-8 text-start">
                        <h6
                          className={`trending-card-text ${
                            expanded[value.id] ? "dot" : "truncate"
                          }`}
                          onClick={() => toggleContent(value.id)}
                        >
                          {value.title}
                        </h6>
                        {/* <h6 className="card-text card-text-time-26">
                    {(() => {
                                  const date = new Date(value.created_date);
                                  const now = new Date();
                                  const diffInDays = Math.floor(
                                    (now - date) / (1000 * 60 * 60 * 24)
                                  );

                                  return diffInDays > 7 ? (
                                    // Calendar Icon
                                    <svg
                                      width="15"
                                      height="15"
                                      viewBox="0 0 512 512"
                                      style={{marginTop:"-3px"}}
                                    >
                                      <path
                                        fill="white"
                                        d="M448 64h-48V32h-48v32H160V32h-48v32H64C46.3 64 32 78.3 32 96v352c0 
        17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zm0 
        384H64V192h384v256zm0-288H64v-64h48v32h48v-32h192v32h48v-32h48v64z"
                                      />
                                    </svg>
                                  ) : (
                                    // Clock Icon
                                    <svg
                                      width="15"
                                      height="15"
                                      viewBox="0 0 512 512"
                                      style={{marginTop:"-3px"}}
                                    >
                                      <path
                                        d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 
          0 1 0 512 0A256 256 0 1 0 0 256zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11
          7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 
          120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                                        fill="white"
                                      />
                                    </svg>
                                  );
                                })()}{" "}
                      {formatDate(value.created_date)}
                    </h6> */}
                        <div className="mb-2" key={index}>
                          <button
                            className="text-white border breaking-btn"
                            onClick={() => handleItemClick(value)}
                          >
                            மேலும் அறிய <FontAwesomeIcon icon={faArrowRight} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </>
              {/* )} */}
            </div>

            <div class="col-md-3 footer-col-3">
              <p>
                <NavLink to={"/"} className="nav-item-alter-1 text-white">
                  <FontAwesomeIcon icon={faChevronRight} /> முகப்பு
                </NavLink>
              </p>
              <p>
                <NavLink to={"/News"} className="nav-item-alter-1 text-white">
                  <FontAwesomeIcon icon={faChevronRight} /> செய்திகள்
                </NavLink>
              </p>
              <p>
                <NavLink
                  to={"/News-videos"}
                  className="nav-item-alter-1 text-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} /> வீடியோ
                </NavLink>
              </p>
              <p>
                <NavLink
                  to={"/TamilNadu-news"}
                  className="nav-item-alter-1 text-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} /> தமிழகம்
                </NavLink>
              </p>
              <p>
                <NavLink
                  to={"/India-news"}
                  className="nav-item-alter-1 text-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} /> இந்தியா
                </NavLink>
              </p>
              <p>
                <NavLink
                  to={"/World-news"}
                  className="nav-item-alter-1 text-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} /> உலகம்
                </NavLink>
              </p>
              <p>
                <NavLink
                  to={"/Contact-us"}
                  className="nav-item-alter-1 text-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} /> தொடர்பு கொள்க
                </NavLink>
              </p>
            </div>

            <div class="col-md-4 mt-4 footer-col-4">
              <div className="d-flex gap-2">
                <span>
                  {" "}
                  <FontAwesomeIcon
                    icon={faPodcast}
                    className="footer-location mail-size-bg mt-2"
                  />
                </span>
                <span>Always be the First to Broadcast - ARACIYAL.COM</span>
              </div>
              <h6 className="mt-1">
                <FontAwesomeIcon icon={faPhoneVolume} /> +91 9841042540
              </h6>
              <div className="d-flex gap-2">
                <small>
                  {" "}
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="mail-size-bg mt-2"
                  />{" "}
                </small>
                <small className="mt-2">
                  <a
                    href="mailto:araciyal@gmail.com"
                    className="gmail-link-gopage footer-gmail-link-go"
                  >
                    araciyal@gmail.com
                  </a>
                </small>
              </div>
              <div className="mt-2">
                <span>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-name-1"
                  >
                    <FontAwesomeIcon
                      icon={faFacebookF}
                      className="facebook-icon social-icon"
                    />
                  </a>
                </span>
                <span>
                  <a
                    href="https://www.twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-name"
                  >
                    <FontAwesomeIcon
                      icon={faTwitter}
                      className="twitter-icon social-icon"
                    />
                  </a>
                </span>
                <span>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-name"
                  >
                    <FontAwesomeIcon
                      icon={faInstagram}
                      className="instagram-icon social-icon"
                    />
                  </a>
                </span>
                <span>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-name"
                  >
                    <FontAwesomeIcon
                      icon={faLinkedinIn}
                      className="youtube-icon social-icon"
                    />
                  </a>
                </span>
                <span>
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-icon-name"
                  >
                    <FontAwesomeIcon
                      icon={faYoutube}
                      className="youtube-icon social-icon"
                    />
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="row border-top">
              <div className="col-md-4 text-start">
                <NavLink class="navbar-brand" to={"/"}>
                  <img
                    src={logo1}
                    alt="Logo"
                    className="image-fluid"
                    height={"60px"}
                  />
                </NavLink>
              </div>
              <div className="col-md-8 footer-copy-main">
                <h6 className="footer-copyrihts mt-4">
                  © 2025, All rights reserved <strong>araciyal.com </strong>.
                  Designed & Developed by{" "}
                  <strong>
                    <Link
                      to={"https://hermonsolutions.com/"}
                      className="text-white"
                      target="_blank"
                    >
                      HERMON Solutions
                    </Link>
                  </strong>
                </h6>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
