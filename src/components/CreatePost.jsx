// src/components/CreatePost.jsx
import React from "react";
import "../styles/App.css";

function CreatePost({ userAvatar }) {
  return (
    <div className="card create-post">
      {/* Header */}
      <div className="create-post-header">
        <img src={userAvatar} alt="Your Avatar" className="post-avatar" />
        <div className="create-post-input" role="button" tabIndex="0">
          What's on your mind, Rochel?
        </div>
      </div>

      {/* Actions */}
      <div className="create-post-actions">
        <div className="action-item">🎥 Live video</div>
        <div className="action-item">📸 Photo/video</div>
        <div className="action-item">😊 Feeling/activity</div>
      </div>
    </div>
  );
}

export default CreatePost;
