import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card">
      <div className="skill-header">
        <div className="skill-title-wrapper">
          <span className="skill-icon">{skill.icon}</span>
          <div>
            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-experience">{skill.experience}</p>
          </div>
        </div>
        {skill.badge && (
          <span className="skill-badge">{skill.badge}</span>
        )}
      </div>

      <div className="skill-progress">
        <div className="progress-info">
          <span className="progress-level">{skill.level}</span>
          <span className="progress-percentage">{skill.percentage}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${skill.percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;