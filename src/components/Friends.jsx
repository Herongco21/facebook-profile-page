import React from 'react';
import '../styles/App.css';

function Friends({ friends }) {
  return (
    <div className="card">
      <h2>Friends</h2>
      <p className="friends-count">{friends.length} friends</p>
      <div className="friends-grid">
        {friends.slice(0, 9).map(friend => ( // Show up to 9 friends
          <div key={friend.id} className="friend-item">
            <img src={friend.avatar} alt={friend.name} className="friend-avatar" />
            <span className="friend-name">{friend.name}</span>
          </div>
        ))}
      </div>
      <button className="btn btn-secondary btn-full-width">See all friends</button>
    </div>
  );
}

export default Friends;