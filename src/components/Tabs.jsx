import React, { useState } from "react";
import "../styles/App.css";

function Tabs() {
  const [activeTab, setActiveTab] = useState("Posts");

  const photos = [
    "/photo2.jpg",
    "/photo3.jpg",
    "/photo4.jpg",
    "/photo5.jpg",
    "/photo4.jpg",
    "/photo2.jpg",
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Posts":
        return <div>Here are the posts...</div>;
      case "About":
        return <div>About section content...</div>;
      case "Friends":
        return <div>Friends list here...</div>;
      case "Photos":
        return (
          <div className="photos-grid">
            {photos.map((src, index) => (
              <div key={index} className="photo-item">
                <img src={src} alt={`Photo ${index + 1}`} />
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="tabs-container">
        <button
          className={`tab-item ${activeTab === "Posts" ? "active" : ""}`}
          onClick={() => setActiveTab("Posts")}
        >
          Posts
        </button>
        <button
          className={`tab-item ${activeTab === "About" ? "active" : ""}`}
          onClick={() => setActiveTab("About")}
        >
          About
        </button>
        <button
          className={`tab-item ${activeTab === "Friends" ? "active" : ""}`}
          onClick={() => setActiveTab("Friends")}
        >
          Friends
        </button>
        <button
          className={`tab-item ${activeTab === "Photos" ? "active" : ""}`}
          onClick={() => setActiveTab("Photos")}
        >
          Photos
        </button>
      </div>

      <div className="tab-content">{renderContent()}</div>
    </div>
  );
}

export default Tabs;
