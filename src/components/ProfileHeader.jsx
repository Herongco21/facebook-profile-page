import React from 'react';
import '../styles/App.css';

function ProfileHeader({ user }) {
  return (
    <div className="profile-header">
      <div className="cover-photo-container">
        <img src={user.coverPhoto} alt="Cover" className="cover-photo" />
      </div>
      <div className="profile-picture-container">
        <img src={user.profilePicture} alt="Profile" className="profile-picture" />
      </div>
      <h1 className="profile-name">{user.name}</h1>
      <p className="profile-bio">{user.bio}</p>
      <div className="profile-actions">
        <button className="btn btn-primary">Add to story</button>
        <button className="btn btn-secondary">Edit profile</button>
      </div>
    </div>
  );
}

export default ProfileHeader;
