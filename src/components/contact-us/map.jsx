import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "./index.css"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRoute } from "@fortawesome/free-solid-svg-icons";

function Contactus_map() {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    mapboxgl.accessToken = "pk.eyJ1IjoidGVqYS1zaHJlZSIsImEiOiJjbHo4OWF6ZHgwMGwxMmxzYWxzaTk1YnNiIn0.hpbbzYRq7WOaOPwInekf9w";

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [80.1983, 13.0707],
      zoom: 14
    });

    new mapboxgl.Marker().setLngLat([80.1983, 13.0707]).addTo(map);

    document.getElementById("zoom-in").addEventListener("click", () => map.zoomIn());
    document.getElementById("zoom-out").addEventListener("click", () => map.zoomOut());

    return () => map.remove(); 
  }, []);

  return (
   <div className=" mt-4">
     <div className="map-wrapper">
      <div className="address-box">
      <FontAwesomeIcon icon={faRoute} className="map-icon-contact"/>  Chennai, Tamil Nadu
      </div>

      <div ref={mapContainerRef} className="map"></div>

      <div className="zoom-buttons">
        <button id="zoom-in" className="zoom-button">+</button>
        <button id="zoom-out" className="zoom-button">−</button>
      </div>
    </div>
   </div>
  );
};

export default Contactus_map;
