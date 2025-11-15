import { API_URL } from "../service/endpoint";
import { environment } from "../environment/environment";
import { toast } from "react-toastify";

const API_BASE_URL = environment.apiBaseUrl;

//category list

export const NewsList = async (pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsListEnd}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

export const CategorySublist = async (pageIndex, dataLength) => {
  const categoryIds = localStorage.getItem("categoryId");
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.CategorySubList}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        category_id: categoryIds,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in categorySubList:", error);
    throw error;
  }
};

// tamilnadu list,

export const NewsListTamilnadu = async (
  pageIndex,
  dataLength,
  filters = {}
) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsListEnd}`, {
      method: "POST",

      body: JSON.stringify({
        filter: {
          date: filters.date || "",
          news_speciality_id: filters.news_speciality_id || "",
          tag: filters.tag || "",
          subcategory_id: filters.subcategory_id || "",
          category_id: filters.category_id || "",
        },
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

// popular news,

export const PopularNews = async (pageIndex, dataLength, filters = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsListEnd}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
        filter: {
          date: filters.date || "",
          news_speciality_id: filters.news_speciality_id || "",
          tag: filters.tag || "",
          subcategory_id: filters.subcategory_id || "",
          category_id: filters.category_id || "",
        },
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

export const GalleryImage = async (pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.GalleryImageList}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

export const VideoNewsList = async (pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.VideoList}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

// contactUs,

export const ContactUs = async (fullname, email, phoneno, msg) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.Contact_us}`, {
      method: "POST",

      body: JSON.stringify({
        contact_name: fullname,
        contact_email: email,
        contact_phone: phoneno,
        message: msg,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "message failed");
    }
    return responseData;
  } catch (error) {
    throw error;
  }
};

// ads-home-list,

export const HomeAds = async (position = "top")=> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.HomeAds}`, {
      method: "POST",

      body: JSON.stringify({
        filter: "home",
        positon:position
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};
// ads-news-list,

export const NewsAds = async (header = "news")=> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsAds}`, {
      method: "POST",

      body: JSON.stringify({
        filter: "news",
        header_name:header
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

// details list,

export const NewsDetailsAds = async (position = "top")=> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.NewsDetailsAds}`, {
      method: "POST",

      body: JSON.stringify({
        filter: "home",
        positon:position
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};


// sociaList

export const MalaysiaSocialMedia = async (pageIndex, dataLength) => {
  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.MalaysiaSocialList}`, {
      method: "POST",

      body: JSON.stringify({
        pageIndex: pageIndex,
        dataLength: dataLength,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data is Not Fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in ProductList:", error);
    throw error;
  }
};

// editorlist,

export const EditorPicList = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_BASE_URL}${API_URL.EditorPicMain}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filter: "home",
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.apiStatus.message || "Data not fetch");
    }

    return responseData;
  } catch (error) {
    console.error("error in productList:", error);
    throw error;
  }
};