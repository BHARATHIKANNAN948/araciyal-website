import React, { useState, useEffect } from "react";
import "./index.css";
import { toast } from "react-toastify";
import { environment } from "../../environment/environment";
import {
  VideoNewsList,
  PopularNews,
  GalleryImage,
} from "../../service/apiserver";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
// import { Modal } from "react-bootstrap";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";

function Trending_News() {
  const [showModal, setShowModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 4;
  const API_BASE_URL = environment.apiBaseUrl;
  const navigate = useNavigate();

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      setLoading(true);
      try {
        const offset = currentPage - 1;
        const responseData = await VideoNewsList(offset, recordsPerPage);
        if (!isCancelled && responseData.apiStatus.code === "200") {
          setList(responseData.result.VideoGalleryData);
        } else {
          // toast.success(responseData.apiStatus.message);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error("Error fetching videos:", error);
          // toast.error("An error occurred while fetching the news list.");
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isCancelled = true;
    };
  }, [currentPage]);

  const handleVideoClick = (videoPath) => {
    if (videoPath) {
      setVideoUrl(videoPath);
      setTimeout(() => {
        const modal = new window.bootstrap.Modal(
          document.getElementById("videoModal")
        );
        modal.show();
      }, 0);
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

  const [expanded, setExpanded] = useState({});

  const toggleContent = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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
  useEffect(() => {
    getEmbedLink();
  }, []);

  return (
    <>
      {/* {list.length > 0 && ( */}
      <div className="container">
        <div className="mt-2 about-us-header">
          <h4 className="trending-news-header">Trending Videos</h4>
          <p className="trending-news-header-underline"></p>
        </div>

        <div className="row mb-4">
          {list.length === 0 ? (
            <div className="container text-center py-5">
              <img src={No_Data_Found} alt="no-data-found" height="300" />
              <p className="no-data-class mt-3">
                "Oops! No trending reels at the moment."
              </p>
            </div>
          ) : (
            list.slice(0, 4).map((video, index) => (
              <div key={index} className="col-md-3">
                <div className="card border-0 rounded-0 text-start">
                  <div className="video-thumbnail">
                    <div
                      style={{
                        position: "relative",
                        display: "inline-block",
                        cursor: "pointer",
                      }}
                      onClick={() => handleVideoClick(video.video_link)}
                    >
                      <iframe
                        src={getEmbedLink(video.video_link)}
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
                  <div className="card-body p-1 text-start">
                    <p
                      class="card-text trending-card-text"
                      className={`trending-card-text ${
                        expanded[video.id] ? "dot" : "truncate"
                      }`}
                      onClick={() => toggleContent(video.id)}
                    >
                      <span className="card-title-span">|</span> {video.title}
                    </p>
                    {/* <p className="card-text card-text-time-1">
                  {(() => {
                    const date = new Date(video.created_date);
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
                  {formatDate(video.created_date)}
                </p> */}
                    <div className="mt-2" key={index}>
                      <button
                        className="breaking-btn"
                        onClick={() => handleVideoClickShow(video)}
                      >
                        மேலும் அறிய <FontAwesomeIcon icon={faArrowRight} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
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
                {/* <h5 className="modal-title" id="videoModalLabel">
                  Trending Video :
                </h5> */}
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
                    height="500"
                    src={getEmbedLink(videoUrl)}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                )}

                <div className="mt-2">
                  <button className="araciyal-popup-button-close" onClick={handleClose}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* )} */}
    </>
  );
}

export default Trending_News;
