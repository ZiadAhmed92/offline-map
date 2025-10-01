import React from "react";
import "../index.css";
import img from "./images.jpeg";

const Header = ({ setShowRadar, showRadar }) => {
  return (
    <div className="header">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginLeft: "10px",
        }}
      >
        <img src={img} alt="logo" className="image" />
        <h2 style={{ color: "rgba(10, 235, 10, 0.6)" }}>Locatify</h2>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginRight: "70px",
        }}
      >
        <button className="btn-header"> Show Tiles</button>
        <button className="btn-header"> Show Boundaries</button>
        <button className="btn-header" onClick={() => setShowRadar(!showRadar)}>
          {showRadar ? "Hiden Radar" : "Show Radar"}{" "}
        </button>
      </div>
    </div>
  );
};
export default Header;
