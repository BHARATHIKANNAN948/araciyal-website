import React from "react";
import "./index.css";

function Loading() {
  return (
    <>
      <div
        className="loader-container d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div className="loader"></div>
      </div>
    </>
  );
}

export default Loading;
