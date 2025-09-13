import React from 'react';
import '../styles/App.css';

function Post({ post }) {
  return (
    <div className="card post">
      <div className="post-header">
        <img src={post.author.avatar} alt="Author Avatar" className="post-avatar" />
        <div className="post-author-info">
          <strong>{post.author.name}</strong>
          <small>{post.timestamp}</small>
        </div>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-actions">
        <button className="btn-post-action">Like</button>
        <button className="btn-post-action">Comment</button>
        <button className="btn-post-action">Share</button>
      </div>
    </div>
  );
}

export default Post;
