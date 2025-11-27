import SkillCard from "./SkillCard";

const skills = [
  { skill: "HTML", level: 90 },
  { skill: "CSS", level: 85 },
  { skill: "JavaScript", level: 80 },
  { skill: "ReactJS", level: 75 },
];

export default function Skills() {
  return (
    <div className="card">
      <h2 className="section-title">Skills</h2>

      <div className="skill-grid">
        {skills.map((s, i) => (
          <SkillCard key={i} skill={s.skill} level={s.level} />
        ))}
      </div>
    </div>
  );
}
