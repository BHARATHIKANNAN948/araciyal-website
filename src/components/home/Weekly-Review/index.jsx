import React, { useState, useEffect } from "react";
import "./index.css";
import Image1 from "../../../assets/Images/week-1.jpg";
import Image2 from "../../../assets/Images/week-2.jpg";
import Image3 from "../../../assets/Images/week-3.jpg";
import Image4 from "../../../assets/Images/breaking-1.jpg";
import Image5 from "../../../assets/Images/breaking-2.jpg";
import Image6 from "../../../assets/Images/breaking-3.jpg";
import Image7 from "../../../assets/Images/breaking-4.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faShareFromSquare,
  faHeart,
  faShoppingCart,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import Advertisment from "../../home/Advsment";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { environment } from "../../environment/environment";
import { NewsList, NewsListTamilnadu } from "../../service/apiserver";
import Loading from "../../common/Loading";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";

function Weekly_Review() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setList] = useState([]);
  const [listIndia, setListIndia] = useState([]);
  const [listWorld, setListWorld] = useState([]);
  const [listSport, setListSport] = useState([]);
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
        subcategory_id: 3,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setList(responseData.result.newsData);
          } else {
            //   toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          //   toast.error("An error occurred while fetching the product list.");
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
        news_speciality_id: "",
        tag: "",
        subcategory_id: 4,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setListIndia(responseData.result.newsData);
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
        news_speciality_id: "",
        tag: "",
        subcategory_id: 1,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setListWorld(responseData.result.newsData);
          } else {
            //  toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          //  toast.error("An error occurred while fetching the product list.");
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
        news_speciality_id: "",
        tag: "",
        subcategory_id: 5,
        category_id: 1,
      };
      try {
        const responseData = await NewsListTamilnadu(0, 20, filters);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setListSport(responseData.result.newsData);
          } else {
            //  toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          //  toast.error("An error occurred while fetching the product list.");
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
      {/* {list.length > 0 && ( */}
        <div className="container">
          {loading ? (
            <Loading />
          ) : (
            <div className="row mb-4">
              <div className="mt-2 about-us-header">
                <h6 className="trending-news-header">Trending week news</h6>
                <p className="trending-news-header-underline"></p>
              </div>
              {list.length === 0 ? (
                <div className="container text-center py-5">
                  <img src={No_Data_Found} alt="no-data-found" height="300" />
                  <p className="no-data-class mt-3">
                    "The week’s top stories are still gathering heat! "
                  </p>
                </div>
              ) : (
                <>
                  <div className="col-md-3 border-end border-bottom">
                    <div className="d-flex justify-content-between border-bottom">
                      <h6 className="weekly-header-tamil">தமிழகம்</h6>
                      <Link
                        to={"/TamilNadu-news"}
                        className="weekly-route-main"
                      >
                        <p className="weekly-header-show">
                          show All{" "}
                          <FontAwesomeIcon
                            icon={faShareFromSquare}
                            className="font-share"
                          />
                        </p>
                      </Link>
                    </div>

                    <div>
                      {currentItems
                        .filter((value) => value.publish_status === 1)
                        .slice(0, 4)
                        .map((value, index) => (
                          <div className="row border-bottom p-2">
                            <div className="col-md-4">
                              <div className="mt-2">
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
                            </div>
                            <div className="col-md-8 text-start">
                              <h6
                                class="card-text trending-card-text"
                                className={`trending-card-text ${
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
                  <div className="col-md-3 border-end border-bottom">
                    <div className="d-flex justify-content-between border-bottom">
                      <h6 className="weekly-header-tamil">இந்தியா</h6>
                      <Link to={"/India-news"} className="weekly-route-main">
                        <p className="weekly-header-show">
                          show All{" "}
                          <FontAwesomeIcon
                            icon={faShareFromSquare}
                            className="font-share"
                          />
                        </p>
                      </Link>
                    </div>

                    <div>
                      {listIndia
                        .filter((value) => value.publish_status === 1)
                        .slice(0, 4)
                        .map((value, index) => (
                          <div className="row border-bottom p-2" key={index}>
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
                                className={`trending-card-text ${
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
                  <div className="col-md-3 border-end border-bottom">
                    <div className="d-flex justify-content-between border-bottom">
                      <h6 className="weekly-header-tamil">உலகம் </h6>
                      <Link to={"/World-news"} className="weekly-route-main">
                        <p className="weekly-header-show">
                          show All{" "}
                          <FontAwesomeIcon
                            icon={faShareFromSquare}
                            className="font-share"
                          />
                        </p>
                      </Link>
                    </div>

                    <div>
                      {listWorld
                        .filter((value) => value.publish_status === 1)
                        .slice(0, 4)
                        .map((value, index) => (
                          <div className="row border-bottom p-2" key={index}>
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
                                className={`trending-card-text ${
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
                  <div className="col-md-3 border-end border-bottom">
                    <div className="d-flex justify-content-between border-bottom">
                      <h6 className="weekly-header-tamil">விளையாட்டு</h6>
                      <Link to={"/World-news"} className="weekly-route-main">
                        <p className="weekly-header-show">
                          show All{" "}
                          <FontAwesomeIcon
                            icon={faShareFromSquare}
                            className="font-share"
                          />
                        </p>
                      </Link>
                    </div>

                    <div>
                      {listSport
                        .filter((value) => value.publish_status === 1)
                        .slice(0, 4)
                        .map((value, index) => (
                          <div className="row border-bottom p-2" key={index}>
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
                                className={`trending-card-text ${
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
                </>
              )}
            </div>
          )}
        </div>
      {/* )} */}
    </>
  );
}

export default Weekly_Review;
