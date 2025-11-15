import React, { useEffect, useState } from "react";
import "./index.css";
import { toast } from "react-toastify";
import { HomeAds } from "../../service/apiserver";
import { environment } from "../../environment/environment";

function Advertisment({ position = "top" }) {
  const API_BASE_URL = environment.apiBaseUrl;
  const [loading, setLoading] = useState(false);
  const [imageData, setImageData] = useState(null);

  const HomeAdList = async () => {
    setLoading(true);
    try {
      const responseData = await HomeAds(position);
      if (responseData.apiStatus.code === "200") {
        const adData = responseData.AdvertisementView[0];
        if (position === "top") setImageData(adData?.homeScreenTop);
        else if (position === "middle") setImageData(adData?.homeScreenMiddle);
        else if (position === "bottom") setImageData(adData?.homeScreenBottom);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      console.error("Error handled:", error);
      // toast.error("An error occurred while fetching the ads.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    HomeAdList();
  }, [position]);

  if (!imageData) return null;

  return (
    <>
      <div>
        <p className="mt-3 container ads-line"></p>
        <div className="ads-main-container p-3 mb-3">
          <p className="ads-content">Advertisment</p>
          <div className="container">
            <div className="card">
              <img
                src={`${API_BASE_URL}/${imageData.path}${imageData.altered_file_name}`}
                alt={`${position} Advertisement`}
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

export default Advertisment;
