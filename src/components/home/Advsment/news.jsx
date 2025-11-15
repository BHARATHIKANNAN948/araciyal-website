import React, { useEffect, useState } from "react";
import "./index.css";
import { toast } from "react-toastify";
import { HomeAds, NewsAds } from "../../service/apiserver";
import { environment } from "../../environment/environment";

function NewsAdvertisment({ header_name = "news" }) {
  const API_BASE_URL = environment.apiBaseUrl;
  const [loading, setLoading] = useState(false);
  const [imageData, setImageData] = useState(null);

  const HomeAdList = async () => {
    setLoading(true);
    try {
      const responseData = await NewsAds(header_name);
      if (responseData.apiStatus.code === "200") {
        const adData = responseData.AdvertisementView;
        if (header_name === "news") setImageData(adData?.news);
        else if (header_name === "video") setImageData(adData?.video);
        else if (header_name === "tamilnadu") setImageData(adData?.tamilnadu);
        else if (header_name === "india") setImageData(adData?.india);
        else if (header_name === "world") setImageData(adData?.world);
        else if (header_name === "sports") setImageData(adData?.sports);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error handled:", error);
    //   toast.error("An error occurred while fetching the ads.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    HomeAdList();
  }, [header_name]);

  if (!imageData) return null;

  return (
    <>
      <div>
        <p className="mt-3 container ads-line"></p>
        <div className="ads-main-container p-3 mb-3">
          <p className="ads-content">Advertisment</p>
          <div className="container">
            <div className="card border-0 rounded-0">
              <img
                src={`${API_BASE_URL}/${imageData.path}${imageData.altered_file_name}`}
                alt={`${header_name} Advertisement`}
              />
            </div>
          </div>
          <p className="ads-content mt-1">
            Skip Ads. <strong>Subscribe Now</strong>
          </p>
        </div>
        <p className="container ads-line"></p>
      </div>
    </>
  );
}

export default NewsAdvertisment;
