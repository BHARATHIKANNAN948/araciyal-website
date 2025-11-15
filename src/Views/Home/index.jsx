import React, { useState, useEffect } from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Breaking_News from "../../components/home/Breaking";
import Trending_News from "../../components/home/TrendingNews";
import Weekly_Review from "../../components/home/Weekly-Review";
import Editor_pictures from "../../components/home/Editor-Pic";
import Category_Home from "../../components/home/Category-home";
import Footer from "../../components/common/Footer";
import Advertisment from "../../components/home/Advsment";
import Loading from "../../components/common/Loading";

function Home() {
  return (
    <>
      <Title title="Home | Araciyal.com">
        <>
          <Navbar />
          <Advertisment position="top" />
          <Breaking_News />
          <Trending_News />
          <Weekly_Review />
          <Editor_pictures />
          <Advertisment position="middle" />
          <Category_Home />
          <Advertisment position="bottom" />
          <Footer />
        </>
      </Title>
    </>
  );
}

export default Home;
