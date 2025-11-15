import React, { useState, useEffect } from "react";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCalendar,
  faHeart,
  faShoppingCart,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import Image1 from "../../../assets/Images/week-1.jpg";
import Image2 from "../../../assets/Images/week-2.jpg";
import Image3 from "../../../assets/Images/week-3.jpg";
import Advertisment from "../../home/Advsment";
import { toast } from "react-toastify";
import { data, Link, useNavigate } from "react-router-dom";
import { environment } from "../../environment/environment";
import {
  NewsListTamilnadu,
  MalaysiaSocialMedia,
} from "../../service/apiserver";
import Loading from "../../common/Loading";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";
import VideoSlider from "./socialmedia";

function Editor_pictures() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [socialMedia, setListSocialMedia] = useState([]);
  const [malysia, setListMalaysia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const navigate = useNavigate();

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const filters = {
        date: "",
        news_speciality_id: "",
        tag: "",
        subcategory_id: 6,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setListMalaysia(responseData.result.newsData);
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

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const filters = {
        date: "",
        tag: "",
        news_speciality_id: 3,
        subcategory_id: "",
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setList(responseData.result.newsData);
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

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = list.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(list.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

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

  const [expanded, setExpanded] = useState({});

  const toggleContent = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // social,

  // const SocialMediaList = async () => {
  //   setLoading(true);
  //   try {
  //     const responseData = await MalaysiaSocialMedia(0, 20);
  //     if (responseData.apiStatus.code === "200") {
  //       setListSocialMedia(responseData.result.SocialMediaData);
  //     } else {
  //       // toast.error(responseData.apiStatus.message);
  //     }
  //   } catch (error) {
  //     console.error("Error handled:", error);
  //     // toast.error("An error occurred while fetching the product list.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   SocialMediaList();
  // }, []);

  // const youtubeData = socialMedia.filter(
  //   (content) => content.platform_name?.toLowerCase() === "youtube"
  // );
  // const InstagramData = socialMedia.filter(
  //   (content) => content.platform_name?.toLowerCase() === "instagram"
  // );
  // const TiktokData = socialMedia.filter(
  //   (content) => content.platform_name?.toLowerCase() === "tiktok"
  // );
  // const FacebookData = socialMedia.filter(
  //   (content) => content.platform_name?.toLowerCase() === "facebook"
  // );

  return (
    <>
      {list.length === 0 ? (
        <div className="container text-center py-5">
          <div className=" mt-4 about-us-header">
            <h4 className="trending-news-header">Malaysia Social Media</h4>
            <p className="trending-news-header-underline"></p>
          </div>
          <img src={No_Data_Found} alt="no-data-found" height="300" />
          <p className="no-data-class mt-3">
            "Malaysia’s stories are brewing - check back in a moment. "
          </p>
        </div>
      ) : (
        <>
          <div className="container mt-2 about-us-header">
            <h4 className="trending-news-header">Malaysia News</h4>
            <p className="trending-news-header-underline"></p>
          </div>
          <div className="weekly-background-img">
            <div className="container">
              <div className="row border-start">
                <div className="col-md-9">
                  <div className="row">
                    <div className="col-md-3 border-end border-bottom p-0">
                      {malysia
                        .filter((value) => value.publish_status === 1)
                        .slice(0, 3)
                        .map((value, index) => (
                          <div class="card border-0 rounded-0">
                            <img
                              src={
                                value.path
                                  ? `${API_BASE_URL}${value.path}`
                                  : "bk"
                              }
                              alt="productname"
                              className="product-image rounded-0" 
                              style={{height:"140px"}}
                            />
                            <div class="card-body text-start">
                              {/* <h6 class="card-title trending-card-title">செய்திகள்</h6> */}
                              <h6
                                class="card-text trending-card-text"
                                className={`news-card-header ${
                                  expanded[value.news_id] ? "dot" : "truncate"
                                }`}
                                onClick={() => toggleContent(value.news_id)}
                              >
                                <span className="card-title-span">|</span>{" "}
                                {value.title}
                              </h6>
                              <p></p>

                              {/* <p className="card-text card-text-time">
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
                                  style={{ marginTop: "-3px" }}
                                >
                                  <path
                                    fill="grey"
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
                                  style={{ marginTop: "-3px" }}
                                >
                                  <path
                                    d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 
          0 1 0 512 0A256 256 0 1 0 0 256zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11
          7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 
          120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                                    fill="grey"
                                  />
                                </svg>
                              );
                            })()}{" "}
                            {formatDate(value.created_date)}
                          </p> */}
                              <div className="mt-2" key={index}>
                                <button
                                  className="breaking-btn"
                                  onClick={() => handleItemClick(value)}
                                >
                                  மேலும் அறிய{" "}
                                  <FontAwesomeIcon icon={faArrowRight} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="col-md-6 border-end border-bottom p-0">
                      {malysia
                        .filter((value) => value.publish_status === 1)
                        .slice(3, 5)
                        .map((value, index) => (
                          <div class="card border-0 rounded-0">
                            <img
                              class="card-img-top rounded-0"
                              src={
                                value.path
                                  ? `${API_BASE_URL}${value.path}`
                                  : "bk"
                              }
                              alt="Card image cap"
                              style={{height:"254.5px"}}
                            />
                            <div class="card-body text-start">
                              <div className="d-flex justify-content-between">
                                {/* <h6 class="card-title trending-card-title"> செய்திகள்</h6> */}
                              </div>
                              <h6
                                class="card-text trending-card-text"
                                className={`news-card-header ${
                                  expanded[value.news_id] ? "dot" : "truncate"
                                }`}
                                onClick={() => toggleContent(value.news_id)}
                              >
                                <span className="card-title-span">|</span>{" "}
                                {value.title}
                              </h6>
                              <p></p>
                              <div className="d-flex justify-content-between">
                                <div className="mt-2" key={index}>
                                  <button
                                    className="breaking-btn"
                                    onClick={() => handleItemClick(value)}
                                  >
                                    மேலும் அறிய{" "}
                                    <FontAwesomeIcon icon={faArrowRight} />
                                  </button>
                                </div>
                                {/* <p className="card-text card-text-time mt-2">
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
                                    style={{ marginTop: "-3px" }}
                                  >
                                    <path
                                      fill="grey"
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
                                  >
                                    <path
                                      d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 
          0 1 0 512 0A256 256 0 1 0 0 256zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11
          7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 
          120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                                      fill="grey"
                                    />
                                  </svg>
                                );
                              })()}{" "}
                              {formatDate(value.created_date)}
                            </p> */}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="col-md-3 border-bottom p-0">
                      {malysia
                        .filter((value) => value.publish_status === 1)
                        .slice(5, 8)
                        .map((value, index) => (
                          <div class="card border-0 rounded-0">
                            <div className="card border-0">
                              <img
                                src={
                                  value.path
                                    ? `${API_BASE_URL}${value.path}`
                                    : "bk"
                                }
                                alt="productname"
                                className="product-image"
                                  style={{height:"140px"}}
                              />
                            </div>
                            <div class="card-body text-start">
                              {/* <h6 class="card-title trending-card-title"> செய்திகள்</h6> */}

                              <h6
                                class="card-text trending-card-text"
                                className={`news-card-header ${
                                  expanded[value.news_id] ? "dot" : "truncate"
                                }`}
                                onClick={() => toggleContent(value.news_id)}
                              >
                                <span className="card-title-span">|</span>{" "}
                                {value.title}
                              </h6>
                              <p></p>
                              {/* <p className="card-text card-text-time">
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
                                  style={{ marginTop: "-3px" }}
                                >
                                  <path
                                    fill="grey"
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
                                >
                                  <path
                                    d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 
          0 1 0 512 0A256 256 0 1 0 0 256zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11
          7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 
          120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                                    fill="grey"
                                  />
                                </svg>
                              );
                            })()}{" "}
                            {formatDate(value.created_date)}
                          </p> */}
                              <div className="mt-2" key={index}>
                                <button
                                  className="breaking-btn"
                                  onClick={() => handleItemClick(value)}
                                >
                                  மேலும் அறிய{" "}
                                  <FontAwesomeIcon icon={faArrowRight} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="border-start border-bottom border-end col-md-3">
                  <div className="mt-2 about-us-header">
                    <h4 className="trending-news-header">Feature News</h4>
                    <p className="trending-news-header-underline"></p>
                  </div>
                  <div>
                    {list
                      .filter((value) => value.publish_status === 1)
                      .map((value, index) => (
                        <div className="row border-top p-2 malaysia-feature-compo" key={index}>
                          <div className="col-md-4">
                            <div className="card border-0">
                              <img
                                src={
                                  value.path
                                    ? `${API_BASE_URL}${value.path}`
                                    : "bk"
                                }
                                alt="productname"
                                className="product-image"
                              />
                            </div>
                          </div>
                          <div className="col-md-8 text-start">
                            <h6
                              class="card-text trending-card-text"
                              className={` ${
                                expanded[value.news_id] ? "dot" : "truncate"
                              }`}
                              onClick={() => toggleContent(value.news_id)}
                            >
                              {value.title}
                            </h6>

                            <div className="mt-2" key={index}>
                              <button
                                className="breaking-btn"
                                onClick={() => handleItemClick(value)}
                              >
                                மேலும் அறிய{" "}
                                <FontAwesomeIcon icon={faArrowRight} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className=" mt-4 about-us-header">
              <h4 className="trending-news-header">Malaysia Social Media</h4>
              <p className="trending-news-header-underline"></p>
            </div>
            
            <VideoSlider />

            {/* <div className="row text-start">
              {youtubeData.length > 0 && (
                <div className="col-md-3 border-end">
                  <h5>Youtube :</h5>
                  <div className="row">
                    {youtubeData.map((content, index) => (
                      <div className="col-md-6 mb-3" key={index}>
                        <div className="card border-0">
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={
                                content.path
                                  ? `${API_BASE_URL}${content.path}${content.altered_file_name}`
                                  : "bk"
                              }
                              alt="productname"
                              className="image-social-media"
                            />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {InstagramData.length > 0 && (
                <div className="col-md-3 border-end">
                  <h5>Instagram :</h5>
                  <div className="row">
                    {InstagramData.map((content, index) => (
                      <div className="col-md-6 mb-3" key={index}>
                        <div className="card border-0">
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={
                                content.path
                                  ? `${API_BASE_URL}${content.path}${content.altered_file_name}`
                                  : "bk"
                              }
                              alt="productname"
                              className="image-social-media"
                            />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {FacebookData.length > 0 && (
                <div className="col-md-3 border-end">
                  <h5>FaceBook :</h5>
                  <div className="row">
                    {FacebookData.map((content, index) => (
                      <div className="col-md-6 mb-3" key={index}>
                        <div className="card border-0">
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={
                                content.path
                                  ? `${API_BASE_URL}${content.path}${content.altered_file_name}`
                                  : "bk"
                              }
                              alt="productname"
                              className="image-social-media"
                            />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {TiktokData.length > 0 && (
                <div className="col-md-3 border-end">
                  <h5>Tiktok :</h5>
                  <div className="row">
                    {TiktokData.map((content, index) => (
                      <div className="col-md-6 mb-3" key={index}>
                        <div className="card border-0">
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={
                                content.path
                                  ? `${API_BASE_URL}${content.path}${content.altered_file_name}`
                                  : "bk"
                              }
                              alt="productname"
                              className="image-social-media"
                            />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div> */}
          </div>
        </>
      )}
    </>
  );
}

export default Editor_pictures;
