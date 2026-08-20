import React from 'react';
import { Link } from 'react-router-dom';
import './UserCard.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.login} className="user-avatar" />
      <div className="user-info">
        <h3 className="user-name">{user.name || user.login}</h3>
        <p className="user-username">@{user.login}</p>
        {user.bio && <p className="user-bio">{user.bio}</p>}
        <div className="user-stats">
          <span>👥 {user.followers} followers</span>
          <span>👤 {user.following} following</span>
          <span>📁 {user.public_repos} repos</span>
        </div>
        <Link to={`/users/${user.login}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default UserCard;