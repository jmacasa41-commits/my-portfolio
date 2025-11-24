const skills = [
  'HTML5 & CSS3 (Sass/Tailwind)',
  'JavaScript (ES6+)',
  'React.js / Redux',
  'Node.js / Express.js', 
  'Git & GitHub',
  'Responsive Design',
  'UI/UX Principles',
];

const About = () => {
  return (
    <section id="about" className="about-section container">
      <h2>About Me</h2>
      
      <div className="about-content-grid fade-in-content"> 
        
        <div className="about-bio">
          
          <p>
            Hi, I’m <strong>James Marco Macasa</strong>, a passionate Front-End Developer focused on creating modern, intuitive, and high-performance web experiences.
          </p>

          

          <p>
            I specialize in building scalable and user-friendly interfaces using the React ecosystem, and I enjoy turning ideas into polished, real-world applications.
          </p>

          <p>
            I love transforming complex problems into elegant solutions.  
            Let’s build something impactful together.
          </p>

          <h3>Personal Information</h3>

          <ul className="personal-info">
            <li><strong>Name:</strong> James Marco Macasa</li>
            <li><strong>Age:</strong> 20 years old</li>
            <li><strong>Location:</strong> Cabuyao, Laguna</li>
            <li><strong>Education:</strong> Pamantasan ng Cabuyao</li>
          </ul>
        </div>

        
        <div className="about-skills">
          <h3>Technical Skills</h3>
          <ul>
            {skills.map((skill, index) => (
              <li 
                key={index} 
                className="skill-item animated-skill" 
                style={{ animationDelay: `${0.2 + index * 0.1}s` }} 
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;
