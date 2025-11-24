import data from "../data/dataMahasiswa.json";

function Skills() {
  return (
    <div>
      <h2>Skills</h2>
      <ul>
        {data.skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
