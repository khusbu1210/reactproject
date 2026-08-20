import React from 'react';
import './UserDetails.css';

const UserDetails = ({ user }) => {
  return (
    <div className="user-details">
      <div className="user-details-header">
        <img src={user.avatar_url} alt={user.login} className="details-avatar" />
        <div className="details-info">
          <h1 className="details-name">{user.name || user.login}</h1>
          <p className="details-username">@{user.login}</p>
          {user.bio && <p className="details-bio">{user.bio}</p>}
          <div className="details-stats">
            <div className="stat-item">
              <span className="stat-value">{user.followers}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.following}</span>
              <span className="stat-label">Following</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{user.public_repos}</span>
              <span className="stat-label">Repositories</span>
            </div>
          </div>
          <div className="details-links">
            {user.blog && (
              <a href={user.blog} target="_blank" rel="noopener noreferrer" className="details-link">
                🌐 Blog
              </a>
            )}
            <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="details-link">
              🔗 View on GitHub
            </a>
          </div>
        </div>
      </div>
      {user.company && (
        <p className="details-company">🏢 {user.company}</p>
      )}
      {user.location && (
        <p className="details-location">📍 {user.location}</p>
      )}
    </div>
  );
};

export default UserDetails;