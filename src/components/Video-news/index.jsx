import React, { useState, useEffect } from "react";
import "./index.css";
import Image4 from "../../assets/Images/Editor-pic-img.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import Advertisment from "../home/Advsment";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { environment } from "../environment/environment";
import { VideoNewsList, PopularNews, GalleryImage } from "../service/apiserver";
import Loading from "../common/Loading";
import Pagination from "react-bootstrap/Pagination";
// import { Modal } from "react-bootstrap";
import NewsAdvertisment from "../home/Advsment/news";
import No_Data_Found from "../../assets/Images/no-data-araciyal.png";

function Video_News() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [popularnews, setPopularNews] = useState([]);
  const [recentnews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(4);
  const [totalRecords, setTotalRecords] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleVideoClick = (videoPath) => {
    if (videoPath) {
      setVideoUrl(videoPath);

      const modalElement = new window.bootstrap.Modal(
        document.getElementById("videoModal")
      );
      modalElement.show();
    }
  };

  const handleClose = () => {
    const modalElement = document.getElementById("videoModal");
    const modalInstance = window.bootstrap.Modal.getInstance(modalElement);
    if (modalInstance) {
      modalInstance.hide();
    }

    setTimeout(() => {
      setVideoUrl("");
    }, 300);
  };

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);

      try {
        const offset = currentPage - 1;
        const responseData = await VideoNewsList(offset, recordsPerPage);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setList(responseData.result.VideoGalleryData);
            setTotalRecords(responseData.result.totalRecordCount);
            console.log(responseData, "bkkkkkkkkk");
            //  toast.success(responseData.apiStatus.message);
          } else {
            // toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          // toast.error("An error occurred while fetching the news list.");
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
  }, [currentPage]);

  const totalPages = Math.ceil(totalRecords / recordsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const renderPaginationItems = () => {
    let items = [];
    const maxPageNumbersToShow = 7;
    const halfRange = Math.floor(maxPageNumbersToShow / 2);

    let startPage, endPage;
    if (totalPages <= maxPageNumbersToShow) {
      startPage = 1;
      endPage = totalPages;
    } else if (currentPage <= halfRange) {
      startPage = 1;
      endPage = maxPageNumbersToShow;
    } else if (currentPage + halfRange >= totalPages) {
      startPage = totalPages - maxPageNumbersToShow + 1;
      endPage = totalPages;
    } else {
      startPage = currentPage - halfRange;
      endPage = currentPage + halfRange;
    }

    if (startPage > 1) {
      items.push(
        <Pagination.Item
          key="1"
          active={1 === currentPage}
          onClick={() => handlePageChange(1)}
        >
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
      }
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      items.push(
        <Pagination.Item
          key={totalPages}
          active={totalPages === currentPage}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return items;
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

  const handleGalleryClick = (item1) => {
    localStorage.setItem("GalleryId", item1.id);
    navigate(`/Gallery-list/${item1.id}`, { state: { itemDetails1: item1 } });
  };

  const handleVideoClickShow = (item2) => {
    localStorage.setItem("VideoId", item2.id);
    navigate(`/Video-list/${item2.id}`, { state: { itemDetails2: item2 } });
  };

  //popular news,
  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const filters = {
        date: "",
        news_speciality_id: 4,
        tag: "",
        subcategory_id: "",
        category_id: 1,
      };
      try {
        const responseData = await PopularNews(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setPopularNews(responseData.result.newsData);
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

  // Gallery-list,

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);

      try {
        const responseData = await GalleryImage(0, 20);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setGallery(responseData.result.ImageGalleryData);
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

  function getEmbedLink(url) {
    try {
      const urlObj = new URL(url);
      let videoId = urlObj.searchParams.get("v");

      if (!videoId) {
        const pathname = urlObj.pathname;
        const shortsMatch = pathname.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
        const embedMatch = pathname.match(/\/embed\/([a-zA-Z0-9_-]+)/);

        if (shortsMatch) {
          videoId = shortsMatch[1];
        } else if (embedMatch) {
          videoId = embedMatch[1];
        }
      }

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
      return url;
    } catch {
      return url;
    }
  }
  useEffect(() => {
    getEmbedLink();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="container">
          {list.length === 0 ? (
            <div className="container text-center py-5">
              <img src={No_Data_Found} alt="no-data-found" height="300" />
              <p className="no-data-class mt-3">
                "Currently no clips, but the next big scoop may go live any
                second!"
              </p>
            </div>
          ) : (
            <div className="row mt-2">
              <div className="col-md-8">
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">செய்திகள்</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div
                  id="carouselExampleCaptions"
                  className="carousel slide"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-indicators">
                    {list.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        data-bs-target="#carouselExampleCaptions"
                        data-bs-slide-to={index}
                        className={index === 0 ? "active" : ""}
                        aria-current={index === 0 ? "true" : "false"}
                        aria-label={`Slide ${index + 1}`}
                      ></button>
                    ))}
                  </div>

                  <div className="carousel-inner">
                    {list.map((value, index) => (
                      <div
                        className={`carousel-item ${
                          index === 0 ? "active" : ""
                        }`}
                        data-bs-interval="5000"
                        key={index}
                      >
                        <div className="card mb-3 border-0">
                          <div className="row g-0">
                            <div className="col-md-4">
                              <div
                                style={{
                                  position: "relative",
                                  display: "inline-block",
                                  cursor: "pointer",
                                }}
                                onClick={() =>
                                  handleVideoClick(value.video_link)
                                }
                              >
                                {/* <iframe
                                                                width="270"
                                                                height="150"
                                                                src={value.video_link}
                                                                title="YouTube video player"
                                                                frameBorder="0"
                                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                                referrerPolicy="strict-origin-when-cross-origin"
                                                                allowFullScreen
                                                            ></iframe> */}
                                <iframe
                                  width="260"
                                  height="115"
                                  src={getEmbedLink(value.video_link)}
                                  title="YouTube video player"
                                  frameBorder="0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  referrerPolicy="strict-origin-when-cross-origin"
                                  allowFullScreen
                                ></iframe>
                                <div
                                  style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    background: "transparent",
                                  }}
                                ></div>
                              </div>
                            </div>
                            <div className="col-md-8">
                              <div className="card-body text-start p-3">
                                <div className="d-flex justify-content-between">
                                  {/* <div>
                                                                    <h4 className="card-title card-title-home-1">
                                                                        <span className="card-title-span">|</span> செய்திகள்
                                                                    </h4>
                                                                </div> */}
                                </div>
                                <h6 className="card-text card-text-home-1">
                                  <span className="card-title-span">|</span>{" "}
                                  {value.title}
                                </h6>
                                {/* <div>
                                <p className="card-text card-text-time-1">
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
                                      style={{marginTop:"-3px"}}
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
                                </p>
                              </div> */}
                                <div className="mt-4">
                                  <button
                                    className="breaking-btn"
                                    onClick={() => handleVideoClickShow(value)}
                                  >
                                    மேலும் அறிய{" "}
                                    <FontAwesomeIcon icon={faArrowRight} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide="prev"
                  >
                    <FontAwesomeIcon
                      icon={faAngleLeft}
                      className="breaking-prev-btn-1"
                    />
                    <span className="visually-hidden">Previous</span>
                  </button>
                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide="next"
                  >
                    <FontAwesomeIcon
                      icon={faAngleRight}
                      className="breaking-prev-btn-1"
                    />
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>

                <NewsAdvertisment header_name="video" />
                <div className="card mb-3 border-0 border-bottom rounded-0">
                  {list.map((value, index) => (
                    <div
                      key={index}
                      className="row g-0 border-bottom mt-2 pb-4"
                    >
                      <div className="col-md-4">
                        <div
                          style={{
                            position: "relative",
                            display: "inline-block",
                            cursor: "pointer",
                          }}
                          onClick={() => handleVideoClick(value.video_link)}
                        >
                          <iframe
                            width="260"
                            height="150"
                            src={getEmbedLink(value.video_link)}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          ></iframe>
                          <div
                            style={{
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%",
                              height: "100%",
                              background: "transparent",
                            }}
                          ></div>
                        </div>

                        <div
                          className="modal fade"
                          id="videoModal"
                          tabIndex="-1"
                          aria-labelledby="videoModalLabel"
                          data-bs-backdrop="static"
                          data-bs-keyboard="false"
                          aria-hidden="true"
                        >
                          <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content">
                              <div className="modal-header border-0 p-0">
                                <button
                                  type="button"
                                  className="btn-close popup-close-btn"
                                  data-bs-dismiss="modal"
                                  aria-label="Close"
                                  onClick={handleClose}
                                ></button>
                              </div>
                              <div className="modal-body text-center">
                                {videoUrl && (
                                  <iframe
                                    width="100%"
                                    height="400"
                                    src={getEmbedLink(videoUrl)}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                  ></iframe>
                                )}
                                <div className="mt-2">
                                  <button
                                    className="araciyal-popup-button-close"
                                    onClick={handleClose}
                                  >
                                    Close
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-8">
                        <div className="card-body text-start p-3">
                          {/* <div>
                                                        <h4 className="card-title card-title-home-1"> செய்திகள்</h4>
                                                    </div> */}

                          <h6 className="card-text card-text-home-1">
                            <span className="card-title-span">|</span>{" "}
                            {value.title}
                          </h6>
                          <h6>{value.sub_title}</h6>
                          <div className="d-flex justify-content-between">
                            <div className="mt-2" key={index}>
                              <button
                                className="breaking-btn"
                                onClick={() => handleVideoClickShow(value)}
                              >
                                மேலும் அறிய{" "}
                                <FontAwesomeIcon icon={faArrowRight} />
                              </button>
                            </div>
                            {/* <div className="mt-2">
                            <p className="card-text card-text-time-1">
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
                                      style={{marginTop:"-3px"}}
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
                            </p>
                          </div> */}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-4">
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Popular News</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div className="row">
                  {popularnews
                    .filter((value) => value.publish_status === 1)
                    .slice(0, 4)
                    .map((value, index) => (
                      <div className="col-md-6" key={index}>
                        <div className="card text-start border-0">
                          <div className="card border-0">
                            <img
                              src={
                                value.path
                                  ? `${API_BASE_URL}${value.path}`
                                  : "bk"
                              }
                              alt="productname"
                              className="product-image"
                              height={"120px"}
                            />
                          </div>
                          <div className="p-2">
                            <h6
                              className={`news-card-header ${
                                expanded[value.news_id] ? "dot" : "truncate"
                              }`}
                              onClick={() => toggleContent(value.news_id)}
                            >
                              <span className="card-title-span">|</span>{" "}
                              {value.title}
                            </h6>
                            {/* <p className="card-text card-text-time news-timing">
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
                                      style={{marginTop:"-3px"}}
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
                            <div className="mt-2 mb-2" key={index}>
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
                      </div>
                    ))}
                </div>
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Gallery</h4>
                  <p className="trending-news-header-underline"></p>
                </div>

                <div className="row">
                  {gallery
                    .filter((value) => Number(value.publish_status) === 1)
                    .slice(0, 6)
                    .map((value, index) => (
                      <div className="col-md-6" key={index}>
                        <div
                          className="card border-0"
                          onClick={() => handleGalleryClick(value)}
                        >
                          <img
                            src={
                              value.path ? `${API_BASE_URL}${value.path}` : "bk"
                            }
                            alt="gallery-img"
                            className="gallery-img-main-3 mt-2"
                          />
                        </div>
                      </div>
                    ))}
                </div>

                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Recent News</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div>
                  {recentnews
                    .filter((value) => value.publish_status === 1)
                    .slice(0, 2)
                    .map((value, index) => (
                      <div className="row mt-3" key={index}>
                        <div className="col-md-6">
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
                        <div className="col-md-6 text-start">
                          <div className="mt-1">
                            <h6
                              className={`news-card-header ${
                                expanded[value.id] ? "dot" : "truncate"
                              }`}
                              onClick={() => toggleContent(value.id)}
                            >
                              <span className="card-title-span">|</span>{" "}
                              {value.title}
                            </h6>
                            {/* <p className="card-text card-text-time news-timing">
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
                                      style={{marginTop:"-3px"}}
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
                      </div>
                    ))}
                </div>
              </div>

              <div className="col-md-12 mt-4 d-flex justify-content-center">
                <div>
                  <Pagination>
                    <Pagination.Prev
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    />
                    {renderPaginationItems()}
                    <Pagination.Next
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    />
                  </Pagination>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default Video_News;
