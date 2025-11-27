import React from 'react';

const Profile = ({ data }) => {
  return (
    <section className="profile-section">
      <div className="profile-card">
        <div className="profile-header">
          <img 
            src={data.photo} 
            alt={data.name}
            className="profile-photo"
          />
          <div className="profile-info">
            <h1 className="profile-name">{data.name}</h1>
            <p className="profile-title">{data.title}</p>
            
            <div className="profile-badges">
              <span className="badge">{data.nim}</span>
              <span className="badge">{data.program}</span>
              <span className="badge">Angkatan {data.angkatan}</span>
            </div>

            <div className="profile-meta">
              <span className="meta-item">
                📍 {data.location}
              </span>
              <span className="meta-item">
                👁️ {data.views} views
              </span>
            </div>

            <p className="profile-bio">{data.bio}</p>

            {data.portfolioLink && (
              <a 
                href={data.portfolioLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="portfolio-button"
              >
                🔗 Visit Portfolio
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;