import React, { useState, useEffect } from "react";
import "./index.css";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import Advertisment from "../home/Advsment";
import { toast } from "react-toastify";
import { GalleryImage } from "../service/apiserver";
import { environment } from "../environment/environment";
import Loading from "../common/Loading";
import Image4 from "../../assets/Images/Editor-pic-img.jpeg";
import DetailsAdvertisment from "../home/Advsment/details";

function Video_Image() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(true);
  const VideoId = localStorage.getItem("VideoId");
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const [videoGalleryData, setVideoGalleryData] = useState(null);

  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const fetchVideoGalleryData = async () => {
      try {
        const url = `${API_BASE_URL}/userview/getvideogallery/${VideoId}`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const responseData = await response.json();

        if (responseData.apiStatus.code === "200") {
          setVideoGalleryData(responseData.result.videoGalleryData);
        } else {
          // toast.error(responseData.apiStatus.message);
        }
      } catch (error) {
        // console.error("Error fetching video gallery data:", error);
        // toast.error("An error occurred while fetching the video gallery data.");
      } finally {
        setLoading(false);
      }
    };

    if (VideoId) {
      fetchVideoGalleryData();
    }
  }, [VideoId]);

  useEffect(() => {
    let multiTimeApiCall = false;

    const fetchData = async () => {
      setLoading(true);

      try {
        const responseData = await GalleryImage(0, 20);
        if (!multiTimeApiCall) {
          if (responseData.apiStatus.code === "200") {
            setList(responseData.result.ImageGalleryData);
            // toast.success(responseData.apiStatus.message);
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

  const handleVideoClickShow = (item2) => {
    localStorage.setItem("VideoId", item2.id);
    navigate(`/Video-list/${item2.id}`, { state: { itemDetails2: item2 } });
  };

function getEmbedLink(url) {
  try {
    const urlObj = new URL(url);
    let videoId = urlObj.searchParams.get("v");

    // If not a standard watch?v= URL, check for /shorts/VIDEO_ID or /embed/VIDEO_ID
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
  useEffect(() =>{
    getEmbedLink();
  },[]);

  return (
    <>
      <Navbar />

      <div className="News-route-cotainer p-3">
        <div className="container">
          <h4 className="news-route-content">
            <Link to={"/"} className="news-router-slash">
              முகப்பு
            </Link>{" "}
            / புகைபடம்,வீடியோ
          </h4>
        </div>
      </div>
      {loading ? (
        <Loading />
      ) : (
        <div className="container">
          {videoGalleryData && (
            <div className="row mt-2">
              <div className="col-md-8">
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">
                    {videoGalleryData.title}
                  </h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div className="card border-0">
                  {/* <iframe
                    height="500"
                    src={videoGalleryData.video_link}
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                  ></iframe> */}
                  <iframe
                   height="500"
                    src={getEmbedLink(videoGalleryData.video_link)}
                    title="YouTube video player"
                   frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <DetailsAdvertisment position="left" />
                <div className="card border-0">
                  <p
                    className="text-start"
                    dangerouslySetInnerHTML={{
                      __html: videoGalleryData.description,
                    }}
                  ></p>
                </div>
              </div>
              <div className="col-md-4">
                {/* <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Search</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div className="search-container">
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
                <div className="mt-2 about-us-header">
                  <h4 className="trending-news-header">Gallery</h4>
                  <p className="trending-news-header-underline"></p>
                </div>
                <div></div>
                <div className="card">
                  <img
                    src={
                      videoGalleryData.img_path
                        ? `${API_BASE_URL}/${videoGalleryData.img_path}`
                        : Image4
                    }
                    alt={videoGalleryData.img_original_file_name}
                    className="product-image"
                  />
                </div>
                <DetailsAdvertisment position="rightbottom" />
              </div>
              {/* <div className="mt-2 about-us-header mt-3">
                                <h4 className="trending-news-header">Related News</h4>
                                <p className="trending-news-header-underline"></p>
                            </div>
                            <div className="col-md-12">
                                <div className="row">
                                    {list.map((value, index) => (
                                        <div className="col-md-3" key={index}>
                                            <div className="card border-0" onClick={() => handleVideoClickShow(value)}>
                                                <img src={value.img_path ? `${API_BASE_URL}${value.img_path}` : "bk"}
                                                    alt="gallery-img" className="gallery-img-main-3" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div> */}
            </div>
          )}
        </div>
      )}
      <Footer />
    </>
  );
}

export default Video_Image;
