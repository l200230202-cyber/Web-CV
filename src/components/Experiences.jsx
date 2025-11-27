import React from 'react';
import ExperienceCard from './ExperienceCard';

const Experiences = ({ data }) => {
  return (
    <section className="experiences-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <div className="timeline">
          {data.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;