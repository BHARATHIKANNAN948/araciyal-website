import React, { useEffect, useState } from "react";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faShareFromSquare,
  faHeart,
  faShoppingCart,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import Image1 from "../../../assets/Images/edit-pic-img.jpg";
import { EditorPicList } from "../../service/apiserver";
import { environment } from "../../environment/environment";
import No_Data_Found from "../../../assets/Images/no-data-araciyal.png";

function Category_Home() {
  const API_BASE_URL = environment.apiBaseUrl;
  const [list, setImageList] = useState("");
  const [loading, setLoading] = useState(false);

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
      {list?.MainImage ? (
        <div className="container">
          <div className="mt-2 d-flex justify-content-between">
            <div>
              <h4 className="trending-news-header">Editor’s Picks</h4>
              <p className="trending-news-header-underline"></p>
            </div>
            <div>
              {/* <h6>Show All <FontAwesomeIcon icon={faShareFromSquare} className="font-share" /></h6> */}
            </div>
          </div>
          <div className="card border-0">
            <div className="card">
              <img
                src={`${API_BASE_URL}/${list.MainImage.path}${list.MainImage.altered_file_name}`}
                alt="Top Advertisement"
              />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="container text-center py-5">
            <div>
              <h4 className="trending-news-header">Editor’s Picks</h4>
              <p className="trending-news-header-underline"></p>
            </div>
            <img src={No_Data_Found} alt="no-data-found" height="300" />
            <p className="no-data-class mt-3">
              "Our editor is still making the perfect selection."
            </p>
          </div>
        </>
      )}
    </>
  );
}
export default Category_Home;
