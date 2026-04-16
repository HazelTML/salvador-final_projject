import React from 'react';

const Skills = () => {
  const skills = ['JavaScript', 'React', 'CSS', 'HTML', 'Node.js', 'Git'];
  
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
