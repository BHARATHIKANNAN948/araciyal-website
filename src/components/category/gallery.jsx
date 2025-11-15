import React, { useState, useEffect } from "react";
import './index.css';
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight, faArrowRight, faMagnifyingGlass, faBars } from "@fortawesome/free-solid-svg-icons";
import Advertisment from "../home/Advsment";
import { toast } from "react-toastify";
import { NewsList, GalleryImage } from "../service/apiserver";
import { environment } from "../environment/environment";
import Loading from "../common/Loading";
import { API_URL } from "../service/endpoint";
import Image4 from '../../assets/Images/Editor-pic-img.jpeg';
import DetailsAdvertisment from "../home/Advsment/details";

function Gallery_Image() {
    const API_BASE_URL = environment.apiBaseUrl;
    const [value, setValue] = useState(null);
    const [loading, setLoading] = useState(null);
    const GalleryId = localStorage.getItem("GalleryId");
    const [list, setList] = useState([]);
    const navigate = useNavigate();
    const [galleryData, setGalleryData] = useState(null);

     const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

    useEffect(() => {
        const fetchGalleryData = async () => {
            try {
                const url = `${API_BASE_URL}/userview/getimagegallery/${GalleryId}`;
                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });
                const responseData = await response.json();

                if (responseData.apiStatus.code === "200") {
                    setGalleryData(responseData.result.ImageGalleryData);
                } else {
                    // toast.error(responseData.apiStatus.message);
                }
            } catch (error) {
                // console.error("Error fetching gallery data:", error);
                // toast.error("An error occurred while fetching the gallery data.");
            } finally {
                setLoading(false);
            }
        };

        if (GalleryId) {
            fetchGalleryData();
        }
    }, [GalleryId]);

    // Gallery-list,

    useEffect(() => {
        let multiTimeApiCall = false;

        const fetchData = async () => {
            setLoading(true);

            try {
                const responseData = await GalleryImage(0, 20);
                if (!multiTimeApiCall) {
                    if (responseData.apiStatus.code === "200") {
                        setList(responseData.result.ImageGalleryData);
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

    const handleGalleryClick = (item1) => {
        localStorage.setItem("GalleryId", item1.id)
        navigate(`/Gallery-list/${item1.id}`, { state: { itemDetails1: item1 } });
    };

    return (
        <>
            <Navbar />

            <div className="News-route-cotainer p-3">
                <div className="container">
                    <h4 className="news-route-content"><Link to={'/'} className="news-router-slash">முகப்பு</Link> / புகைபடம்,வீடியோ</h4>
                </div>
            </div>
            {loading ? (
                <Loading />
            ) : (
                <div className="container">
                    {galleryData && (
                        <div className="row mt-2">
                            <div className="col-md-8">
                                <div className="mt-2 about-us-header">
                                    <h4 className="trending-news-header">{galleryData.title}</h4>
                                    <p className="trending-news-header-underline"></p>
                                </div>
                                <div className="card border-0">
                                    <img
                                        src={galleryData.path ? `${API_BASE_URL}/${galleryData.path}` : Image4}
                                        alt={galleryData.original_file_name}
                                        className="product-image"
                                    />
                                </div>
                                <DetailsAdvertisment position="left" />
                                <div>
                                    <p className="text-start" dangerouslySetInnerHTML={{ __html: galleryData.description }} ></p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                {/* <div className="mt-2 about-us-header">
                                    <h4 className="trending-news-header">Search</h4>
                                    <p className="trending-news-header-underline"></p>
                                </div>
                                <div class="search-container">
                                    <form action="/action_page.php">
                                        <input type="text" placeholder="Search" name="search" className="category-search-bar" />
                                        <button type="submit" className="category-search-bar"><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
                                    </form>
                                </div> */}
                                <div className="mt-2 about-us-header">
                                    <h4 className="trending-news-header">Category</h4>
                                    <p className="trending-news-header-underline"></p>
                                </div>
                                <div className="text-start">
                                    <Link to={'/News'} className="route-livk-category"> <p><FontAwesomeIcon icon={faAngleRight} /> செய்திகள் </p></Link>
                                    <Link to={'/News-videos'} className="route-livk-category"> <p><FontAwesomeIcon icon={faAngleRight} /> வீடியோ </p></Link>
                                    <Link to={'/TamilNadu-news'} className="route-livk-category"> <p><FontAwesomeIcon icon={faAngleRight} /> தமிழகம் </p></Link>
                                    <Link to={'/India-news'} className="route-livk-category"> <p><FontAwesomeIcon icon={faAngleRight} /> இந்தியா </p></Link>
                                    <Link to={'/World-news'} className="route-livk-category"> <p><FontAwesomeIcon icon={faAngleRight} /> உலகம் </p></Link>

                                </div>
                                <DetailsAdvertisment position="righttop" />
                                <div className="mt-2 about-us-header">
                                    <h4 className="trending-news-header">Gallery</h4>
                                    <p className="trending-news-header-underline"></p>
                                </div>
                                <div>

                                </div>
                                <div className="card">
                                    <img
                                        src={galleryData.path ? `${API_BASE_URL}/${galleryData.path}` : Image4}
                                        alt={galleryData.original_file_name}
                                        className="product-image"
                                    />
                                </div>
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
                                            <div className="card border-0" onClick={() => handleGalleryClick(value)}>
                                                <img src={value.path ? `${API_BASE_URL}${value.path}` : "bk"}
                                                    alt="gallery-img" className="gallery-img-main-4" />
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
    )
}

export default Gallery_Image;