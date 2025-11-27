import React from 'react';

const ExperienceCard = ({ experience }) => {
  const getTypeColor = (type) => {
    const colors = {
      project: '#10b981',
      internship: '#3b82f6',
      organization: '#8b5cf6'
    };
    return colors[type] || '#6b7280';
  };

  return (
    <div className="timeline-item">
      <div className="timeline-icon">
        {experience.icon}
      </div>
      
      <div className="experience-card">
        <div className="experience-header">
          <div>
            <h3 className="experience-position">{experience.position}</h3>
            <p className="experience-company">{experience.company}</p>
            <p className="experience-date">
              📅 {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
            </p>
          </div>
          <span 
            className="experience-type"
            style={{ backgroundColor: getTypeColor(experience.type) }}
          >
            {experience.type}
          </span>
        </div>

        <p className="experience-description">{experience.description}</p>

        {experience.technologies.length > 0 && (
          <div className="tech-tags">
            {experience.technologies.map((tech, idx) => (
              <span key={idx} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;