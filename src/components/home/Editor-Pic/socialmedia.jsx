import React, { useEffect, useRef, useState } from "react";
import Image1 from "../../../assets/Images/tvk-1.png";
import Image2 from "../../../assets/Images/tvk-1.png";
import Image3 from "../../../assets/Images/tvk-1.png";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faChevronLeft,
  faEllipsisVertical,
} from "@fortawesome/free-solid-svg-icons";
import {
  NewsListTamilnadu,
  MalaysiaSocialMedia,
} from "../../service/apiserver";
import { environment } from "../../environment/environment";

function VideoSlider() {
  // const sliderRef = useRef(null);
  const youtubeSliderRef = useRef(null);
  const instagramSliderRef = useRef(null);
  const faceBookSlideRef = useRef(null);
  const tiktokSlideRef = useRef(null);

  const API_BASE_URL = environment.apiBaseUrl;

  const scrollLeft = (ref) => {
    ref.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = (ref) => {
    ref.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  const [socialMedia, setListSocialMedia] = useState([]);
  const [loading, setLoading] = useState(false);

  const SocialMediaList = async () => {
    setLoading(true);
    try {
      const responseData = await MalaysiaSocialMedia(0, 20);
      if (responseData.apiStatus.code === "200") {
        setListSocialMedia(responseData.result.SocialMediaData);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error handled:", error);
      // toast.error("An error occurred while fetching the product list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    SocialMediaList();
  }, []);

  const youtubeData = socialMedia.filter(
    (content) => content.platform_name?.toLowerCase() === "youtube"
  );
  const InstagramData = socialMedia.filter(
    (content) => content.platform_name?.toLowerCase() === "instagram"
  );
  const TiktokData = socialMedia.filter(
    (content) => content.platform_name?.toLowerCase() === "tiktok"
  );
  const FacebookData = socialMedia.filter(
    (content) => content.platform_name?.toLowerCase() === "facebook"
  );

  const showArrows = youtubeData.length > 2;
  const showArrowsInsta = InstagramData.length > 2;
  const showArrowsFace = FacebookData.length > 2;
  const showArrowsTik = TiktokData.length > 2;

  // truncate

  const [expandedItems, setExpandedItems] = useState({});
  const truncateText = (text, wordLimit, expandedLimit, id, key) => {
    if (!text) return "";
    const words = text.split(" ");

    if (words.length <= wordLimit || expandedItems[`${id}-${key}`]) {
      if (words.length > wordLimit && expandedItems[`${id}-${key}`]) {
        return (
          <>
            {words.slice(0, wordLimit).join(" ")}
            <br />
            {words.slice(wordLimit, expandedLimit).join(" ")}
          </>
        );
      }
      return text;
    }

    return words.slice(0, wordLimit).join(" ") + "...";
  };

  const toggleExpand = (id, key) => {
    setExpandedItems((prev) => ({
      ...prev,
      [`${id}-${key}`]: !prev[`${id}-${key}`],
    }));
  };

  function stripHtmlTags(str) {
    if (!str) return "";
    return str.replace(/<[^>]*>/g, "");
  }

  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRefs = useRef({});

  const toggleDropdown = (id) => {
    setOpenDropdownId((prevId) => (prevId === id ? null : id));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isClickInsideAny = Object.values(dropdownRefs.current).some((ref) =>
        ref?.contains(event.target)
      );
      if (!isClickInsideAny) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="row">
      <div className="col-md-6 border p-3">
        <div className="video-slider-container">
          <h5 className="reels-video-youtube text-start">Youtube :</h5>
          <p className="reels-heading-underline"></p>

          {showArrows && (
            <button
              className="arrow left"
              onClick={() => scrollLeft(youtubeSliderRef)}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}
          <div className="row">
            <div className="video-slider" ref={youtubeSliderRef}>
              {youtubeData.map((content, index) => (
                <div className="col-md-4 video-card" key={index}>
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
                      className="video-img-short"
                    />
                  </a>
                  <div className="text-start d-flex justify-content-between">
                    <p className="shorts-title-video">
                      {truncateText(
                        stripHtmlTags(content.title),
                        3,
                        12,
                        content.id,
                        "description"
                      )}
                      {stripHtmlTags(content.title).split(" ").length > 5 && (
                        <span
                          className="text-primary mt-1"
                          style={{
                            cursor: "pointer",
                            display: "block",
                          }}
                          onClick={() =>
                            toggleExpand(content.id, "description")
                          }
                        >
                          {/* {expandedItems[`${content.id}-description`]
                            ? "Show less"
                            : "Show more"} */}
                        </span>
                      )}
                    </p>
                    <div
                      className="btn-group dropup reels-dropdow-main"
                      ref={(el) => (dropdownRefs.current[content.id] = el)}
                    >
                      <p
                        className="reels-menu-icon"
                        onClick={() => toggleDropdown(content.id)}
                      >
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          color="#6c6b6b"
                        />
                      </p>

                      {openDropdownId === content.id && (
                        <ul className="dropdown-menu reels-menu-dropdown show">
                          <li>
                            <a
                              href={content.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dropdown-item reels-menu-dropdown-item"
                              onClick={() => setOpenDropdownId(null)}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="#000000"
                                  strokeWidth="2"
                                  fill="none"
                                />
                                <polygon
                                  points="10,8 16,12 10,16"
                                  fill="#000000"
                                />
                              </svg>{" "}
                              <span className="reels-menu-dropdown-item-content">
                                Play
                              </span>
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {showArrows && (
            <button
              className="arrow right"
              onClick={() => scrollRight(youtubeSliderRef)}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      </div>

      <div className="col-md-6 border p-3">
        <div className="video-slider-container">
          <h5 className="reels-video-youtube text-start">Instagram :</h5>
          <p className="reels-heading-underline"></p>
          {showArrowsInsta && (
            <button
              className="arrow left"
              onClick={() => scrollLeft(instagramSliderRef)}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}
          <div className="row">
            <div className="video-slider" ref={instagramSliderRef}>
              {InstagramData.map((content, index) => (
                <div className="col-md-4 video-card" key={index}>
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
                      className="video-img-short"
                    />
                  </a>
                  <div className="text-start d-flex justify-content-between">
                    <p className="shorts-title-video">
                      {truncateText(
                        stripHtmlTags(content.title),
                        3,
                        12,
                        content.id,
                        "description"
                      )}
                      {stripHtmlTags(content.title).split(" ").length > 5 && (
                        <span
                          className="text-primary mt-1"
                          style={{
                            cursor: "pointer",
                            display: "block",
                          }}
                          onClick={() =>
                            toggleExpand(content.id, "description")
                          }
                        >
                          {/* {expandedItems[`${content.id}-description`]
                            ? "Show less"
                            : "Show more"} */}
                        </span>
                      )}
                    </p>
                    <div
                      className="btn-group dropup reels-dropdow-main"
                      ref={(el) => (dropdownRefs.current[content.id] = el)}
                    >
                      <p
                        className="reels-menu-icon"
                        onClick={() => toggleDropdown(content.id)}
                      >
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          color="#6c6b6b"
                        />
                      </p>

                      {openDropdownId === content.id && (
                        <ul className="dropdown-menu reels-menu-dropdown show">
                          <li>
                            <a
                              href={content.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dropdown-item reels-menu-dropdown-item"
                              onClick={() => setOpenDropdownId(null)}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="#000000"
                                  strokeWidth="2"
                                  fill="none"
                                />
                                <polygon
                                  points="10,8 16,12 10,16"
                                  fill="#000000"
                                />
                              </svg>{" "}
                              <span className="reels-menu-dropdown-item-content">
                                Play
                              </span>
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {showArrowsInsta && (
            <button
              className="arrow right"
              onClick={() => scrollRight(instagramSliderRef)}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      </div>

      <div className="col-md-6 border p-3">
        <div className="video-slider-container">
          <h5 className="reels-video-youtube text-start">FaceBook :</h5>
          <p className="reels-heading-underline"></p>
          {showArrowsFace && (
            <button
              className="arrow left"
              onClick={() => scrollLeft(faceBookSlideRef)}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}
          <div className="row">
            <div className="video-slider" ref={faceBookSlideRef}>
              {FacebookData.map((content, index) => (
                <div className="col-md-4 video-card" key={index}>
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
                      className="video-img-short"
                    />
                  </a>
                  <div className="text-start d-flex justify-content-between">
                    <p className="shorts-title-video">
                      {truncateText(
                        stripHtmlTags(content.title),
                        3,
                        12,
                        content.id,
                        "description"
                      )}
                      {stripHtmlTags(content.title).split(" ").length > 5 && (
                        <span
                          className="text-primary mt-1"
                          style={{
                            cursor: "pointer",
                            display: "block",
                          }}
                          onClick={() =>
                            toggleExpand(content.id, "description")
                          }
                        >
                          {/* {expandedItems[`${content.id}-description`]
                            ? "Show less"
                            : "Show more"} */}
                        </span>
                      )}
                    </p>
                    <div
                      className="btn-group dropup reels-dropdow-main"
                      ref={(el) => (dropdownRefs.current[content.id] = el)}
                    >
                      <p
                        className="reels-menu-icon"
                        onClick={() => toggleDropdown(content.id)}
                      >
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          color="#6c6b6b"
                        />
                      </p>

                      {openDropdownId === content.id && (
                        <ul className="dropdown-menu reels-menu-dropdown show">
                          <li>
                            <a
                              href={content.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dropdown-item reels-menu-dropdown-item"
                              onClick={() => setOpenDropdownId(null)}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="#000000"
                                  strokeWidth="2"
                                  fill="none"
                                />
                                <polygon
                                  points="10,8 16,12 10,16"
                                  fill="#000000"
                                />
                              </svg>{" "}
                              <span className="reels-menu-dropdown-item-content">
                                Play
                              </span>
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {showArrowsFace && (
            <button
              className="arrow right"
              onClick={() => scrollRight(faceBookSlideRef)}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      </div>

      <div className="col-md-6 border p-3">
        <div className="video-slider-container">
          <h5 className="reels-video-youtube text-start">TikTok :</h5>
          <p className="reels-heading-underline"></p>
          {showArrowsTik && (
            <button
              className="arrow left"
              onClick={() => scrollLeft(tiktokSlideRef)}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}
          <div className="row">
            <div className="video-slider" ref={tiktokSlideRef}>
              {TiktokData.map((content, index) => (
                <div className="col-md-4 video-card" key={index}>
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
                      className="video-img-short"
                    />
                  </a>
                  <div className="text-start d-flex justify-content-between">
                    <p className="shorts-title-video">
                      {truncateText(
                        stripHtmlTags(content.title),
                        3,
                        12,
                        content.id,
                        "description"
                      )}
                      {stripHtmlTags(content.title).split(" ").length > 5 && (
                        <span
                          className="text-primary mt-1"
                          style={{
                            cursor: "pointer",
                            display: "block",
                          }}
                          onClick={() =>
                            toggleExpand(content.id, "description")
                          }
                        >
                          {/* {expandedItems[`${content.id}-description`]
                            ? "Show less"
                            : "Show more"} */}
                        </span>
                      )}
                    </p>
                    <div
                      className="btn-group dropup reels-dropdow-main"
                      ref={(el) => (dropdownRefs.current[content.id] = el)}
                    >
                      <p
                        className="reels-menu-icon"
                        onClick={() => toggleDropdown(content.id)}
                      >
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          color="#6c6b6b"
                        />
                      </p>

                      {openDropdownId === content.id && (
                        <ul className="dropdown-menu reels-menu-dropdown show">
                          <li>
                            <a
                              href={content.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dropdown-item reels-menu-dropdown-item"
                              onClick={() => setOpenDropdownId(null)}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="#000000"
                                  strokeWidth="2"
                                  fill="none"
                                />
                                <polygon
                                  points="10,8 16,12 10,16"
                                  fill="#000000"
                                />
                              </svg>{" "}
                              <span className="reels-menu-dropdown-item-content">
                                Play
                              </span>
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {showArrowsTik && (
            <button
              className="arrow right"
              onClick={() => scrollRight(tiktokSlideRef)}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default VideoSlider;

{
  /* <div className="btn-group dropup reels-dropdow-main">
                      <p
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        className="reels-menu-icon"
                      >
                        <FontAwesomeIcon
                          icon={faEllipsisVertical}
                          color="#6c6b6b"
                        />
                      </p>
                      <ul className="dropdown-menu reels-menu-dropdown">
                        <li>
                          <a
                            href={content.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="dropdown-item reels-menu-dropdown-item"
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="#000000"
                                strokeWidth="2"
                                fill="none"
                              />
                              <polygon
                                points="10,8 16,12 10,16"
                                fill="#000000"
                              />
                            </svg>{" "}
                            <span className="reels-menu-dropdown-item-content">
                              Play
                            </span>
                          </a>
                        </li>
                      </ul>
                    </div> */
}
