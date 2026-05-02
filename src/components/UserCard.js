import React from 'react';
import './UserCard.css';

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="card-glow" />
      <div className="card-avatar-wrapper">
        <img src={user.avatar} alt={user.name} className="card-avatar" />
        <div className="avatar-border" />
      </div>
      <h2 className="card-name">{user.name}</h2>
      <span className="card-role">{user.role}</span>
      <p className="card-bio">"{user.bio}"</p>
      <div className="card-stats">
        <div className="stat">
          <span className="stat-value">{user.stats.projects}</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">
            {user.stats.followers >= 1000
              ? `${(user.stats.followers / 1000).toFixed(1)}k`
              : user.stats.followers}
          </span>
          <span className="stat-label">Followers</span>
        </div>
      </div>
      <button className="card-btn">VIEW PROFILE</button>
    </div>
  );
}

export default UserCard;