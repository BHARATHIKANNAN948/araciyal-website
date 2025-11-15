import React, { useState, useEffect } from "react";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faAngleRight,
  faAngleLeft,
  faShoppingCart,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { environment } from "../../environment/environment";
import { NewsList, NewsListTamilnadu } from "../../service/apiserver";
import Loading from "../../common/Loading";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";
import BreakingNewsScroll from "./breaking";

function Breaking_News() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [listtn, setListTamilnadu] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // list,
  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);

      try {
        const responseData = await NewsList(0, 20);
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

  // tamilnadu,
  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);
      const filters = {
        date: "",
        news_speciality: "",
        tag: "",
        subcategory_id: 3,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setListTamilnadu(responseData.result.newsData);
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

  return (
    <>
      {loading ? (
        <Loading />
      ) : list.length === 0 ? (
        <div className="container text-center py-5">
          <div className="mt-2 about-us-header">
            <h4 className="trending-news-header">Breaking News</h4>
            <p className="trending-news-header-underline"></p>
          </div>
          <img src={No_Data_Found} alt="no-data-found" height="300" />
          <p className="no-data-class mt-3">
            "Our newsroom is chasing the scoop - check again soon!"
          </p>
        </div>
      ) : (
        <div className="container">
          {/* <div className="breaking-news-container">
            <div className="breaking-news-label">
              <span>⚡ Breaking News</span>
            </div>
            <div className="breaking-news-text">
              <ul>
                {list
                  .filter((value) => value.publish_status === 1)
                  .concat(list)
                  .map((value, index) => (
                    <button
                      className="border-0 bg-transparent"
                      onClick={() => handleItemClick(value)}
                    >
                      <li key={index}>⚡ {value.title}</li>
                    </button>
                  ))}
              </ul>
            </div>
          </div> */}
          {list.length > 0 && (
            <BreakingNewsScroll list={list} onItemClick={handleItemClick} />
          )}

          <div className="row mt-2">
            <div className="col-md-6">
              <div
                id="carouselExampleCaptions"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-indicators">
                  {list
                    .filter((value) => value.publish_status === 1)
                    .map((_, index) => (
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
                  {list
                    .filter((value) => value.publish_status === 1)
                    .map((value, index) => (
                      <div
                        className={`carousel-item ${
                          index === 0 ? "active" : ""
                        }`}
                        data-bs-interval="5000"
                        key={index}
                      >
                        <div className="card mb-3 border-0">
                          <div className="row g-0">
                            <div className="col-md-12">
                              <div className="card border-0">
                                <img
                                  src={
                                    value.path
                                      ? `${API_BASE_URL}${value.path}`
                                      : "bk"
                                  }
                                  alt="productname"
                                  className="product-image"
                                  height={"400px"}
                                />
                              </div>
                            </div>
                            <div className="col-md-12">
                              <div className="card-body text-start p-3">
                                <h6 className="mt-4 card-text card-text-home-m-carusoul">
                                  <span className="card-title-span">|</span>{" "}
                                  {value.title}
                                </h6>
                                <small
                                  className={`card-text-home-5 ${
                                    expanded[value.news_id] ? "dot" : "truncate"
                                  }`}
                                  onClick={() => toggleContent(value.news_id)}
                                >
                                  {" "}
                                  {value.sub_title}
                                </small>

                                <div className="d-flex justify-content-between mt-4">
                                  <div className="mt-2" key={index}>
                                    <button
                                      className="breaking-btn"
                                      onClick={() => handleItemClick(value)}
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
                    className="breaking-prev-btn"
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
                    className="breaking-prev-btn"
                  />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>

            <div className="col-md-6">
              <div className="row">
                {listtn
                  .filter((value) => value.publish_status === 1)
                  .slice(0, 4)
                  .map((value, index) => (
                    <div className="col-md-6" key={index}>
                      <div className="card card-img-main-1">
                        <div className="card border-0">
                          <img
                            src={
                              value.path ? `${API_BASE_URL}${value.path}` : "bk"
                            }
                            alt="productname"
                            className="product-image"
                            height={"200px"}
                          />
                        </div>
                        <div className="card-body p-0 pt-3 text-start">
                          <h6
                            class="text-start card-text card-text-home"
                            className={`card-text-home-5 ${
                              expanded[value.news_id] ? "dot" : "truncate"
                            }`}
                            onClick={() => toggleContent(value.news_id)}
                          >
                            <span className="card-title-span">|</span>{" "}
                            {value.title}
                          </h6>
                          <div className="">
                            {/* <div className="mt-2">
                              <p className="card-text card-text-time">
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
                            <div className="mt-2 mb-4" key={index}>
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
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Breaking_News;
