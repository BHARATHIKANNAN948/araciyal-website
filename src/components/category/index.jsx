import React, { useState, useEffect } from "react";
import "./index.css";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Image1 from "../../assets/Images/tvk-4.jpg";
import Image2 from "../../assets/Images/tvk-5.jpg";
import Image3 from "../../assets/Images/tvk-6.jpg";
import Image4 from "../../assets/Images/Editor-pic-img.jpeg";
import Image5 from "../../assets/Images/breaking-1.jpg";
import Image6 from "../../assets/Images/breaking-2.jpg";
import Image7 from "../../assets/Images/breaking-3.jpg";
import News_img from "../../assets/Images/news-img.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faArrowRight,
  faMagnifyingGlass,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import Advertisment from "../home/Advsment";
import { toast } from "react-toastify";
import { EditorPicList, NewsList } from "../service/apiserver";
import { environment } from "../environment/environment";
import Loading from "../common/Loading";
import { API_URL } from "../service/endpoint";
import DetailsAdvertisment from "../home/Advsment/details";
function Category_page() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(null);
  const categoryId = localStorage.getItem("categoryId");
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    let multiTimeApiCall = false;
    const fetchData = async () => {
      try {
        const url = `${API_BASE_URL}userview/get/${categoryId}`;

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const responseData = await response.json();

        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setValue(responseData.result.newsData);
          } else {
            // toast.error(responseData.apiStatus.message);
          }
        }
      } catch (error) {
        if (!multiTimeApiCall) {
          console.error("Error handled:", error);
          // toast.error("An error occurred while fetching the news.");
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
  }, [categoryId]);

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
          // console.error("Error handled:", error);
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
      return `${diffInMinutes} minute${diffInMinutes === 1 ? "" : "s"} ago, ${date.getFullYear()}`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours === 1 ? "" : "s"} ago, ${date.getFullYear()}`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago, ${date.getFullYear()}`;
    } else {
      const options = { year: "numeric", month: "long", day: "numeric" };
      return date.toLocaleDateString(undefined, options);
    }
  };

  // dot content

  const [expanded, setExpanded] = useState({});

  const toggleContent = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleItemClick = (item) => {
    localStorage.setItem("categoryId", item.news_id);
    navigate(`/Category-list/${item.news_id}`, {
      state: { itemDetails: item },
    });
  };

    const [Editorlist, setImageList] = useState("");
  
    // list,
    const fetchDataList = async (pageNumber) => {
      setLoading(true);
      const token = localStorage.getItem("token");
      try {
        const responseData = await EditorPicList(token);
  
        if (responseData.apiStatus.code === "200") {
          setImageList(responseData.EditorsPicView);
        } else {
          // toast.error(responseData.apiStatus.message);
        }
      } catch (error) {
        console.error("Error handled:", error);
        // toast.error("An error occurred while fetching the Advertisment list.");
      } finally {
        setLoading(false);
      }
    };
    useEffect(() => {
      fetchDataList();
    }, []);

  return (
    <>
      <Navbar />

      <div className="News-route-cotainer p-3">
        <div className="container">
          <h4 className="news-route-content">
            <Link to={"/"} className="news-router-slash">
              முகப்பு
            </Link>{" "}
            / செய்திகள்
          </h4>
        </div>
      </div>
      {loading ? (
        <Loading />
      ) : (
        <div className="container">
          {value && (
            <div className="row mt-2">
              <div className="col-md-8">
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">{value.title}</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div className="card border-0">
                  <img
                    src={value.path ? `${API_BASE_URL}${value.path}` : "bk"}
                    alt="bk"
                    className="product-image"
                  />
                </div>
                <DetailsAdvertisment position="left" />
                <div>
                  <p
                    className="text-start"
                    dangerouslySetInnerHTML={{ __html: value.description }}
                  ></p>
                </div>
              </div>
              <div className="col-md-4">
                {/* <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Search</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div class="search-container">
                  <form action="/action_page.php">
                    <input
                      type="text"
                      placeholder="Search"
                      name="search"
                      className="category-search-bar"
                    />
                    <button type="submit" className="category-search-bar">
                      <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </button>
                  </form>
                </div> */}
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Category</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div className="text-start">
                  <Link to={"/News"} className="route-livk-category">
                    {" "}
                    <p>
                      <FontAwesomeIcon icon={faAngleRight} /> செய்திகள்{" "}
                    </p>
                  </Link>
                  <Link to={"/News-videos"} className="route-livk-category">
                    {" "}
                    <p>
                      <FontAwesomeIcon icon={faAngleRight} /> வீடியோ{" "}
                    </p>
                  </Link>
                  <Link to={"/TamilNadu-news"} className="route-livk-category">
                    {" "}
                    <p>
                      <FontAwesomeIcon icon={faAngleRight} /> தமிழகம்{" "}
                    </p>
                  </Link>
                  <Link to={"/India-news"} className="route-livk-category">
                    {" "}
                    <p>
                      <FontAwesomeIcon icon={faAngleRight} /> இந்தியா{" "}
                    </p>
                  </Link>
                  <Link to={"/World-news"} className="route-livk-category">
                    {" "}
                    <p>
                      <FontAwesomeIcon icon={faAngleRight} /> உலகம்{" "}
                    </p>
                  </Link>
                </div>
                <DetailsAdvertisment position="righttop" />
                 {Editorlist?.GalleryImage ? (
                  <>
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Gallery</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div></div>
                <div className="card">
                    <img
                src={`${API_BASE_URL}/${Editorlist.GalleryImage.path}${Editorlist.GalleryImage.altered_file_name}`}
                alt="Top Advertisement"
              />
                </div>
                </>
                 ):null}
                <DetailsAdvertisment position="rightbottom" />
              </div>
              <div className="mt-2 about-us-header mt-3">
                <h4 className="trending-news-header">Related News</h4>
                <p className="trending-news-header-underline"></p>
              </div>
              <div className="col-md-12">
                <div className="row">
                  {list.slice(0, 4).map((value, index) => (
                    <div className="col-md-3" key={index}>
                      <div class="card border-0 rounded-0">
                        <div className="card border-0">
                          <img
                            src={
                              value.path ? `${API_BASE_URL}${value.path}` : "bk"
                            }
                            alt="productname"
                            className="product-image"
                            height="200px"
                          />
                        </div>
                        <div class="card-body text-start p-3">
                          {/* <div>
                            <h4 class="card-title card-title-home-1">
                              <span className="card-title-span">|</span>{" "}
                              செய்திகள்
                            </h4>
                          </div> */}

                          <p
                            class="card-text card-text-home"
                            className={`content-dis ${
                              expanded[value.id] ? "dot" : "truncate"
                            }`}
                            onClick={() => toggleContent(value.id)}
                          >
                            {value.title}
                          </p>
                          {/* <div>
                            <p class="card-text card-text-time-1">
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
            </div>
          )}
        </div>
      )}
      <Footer />
    </>
  );
}
export default Category_page;
