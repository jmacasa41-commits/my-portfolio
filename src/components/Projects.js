// src/components/Projects.js

const projectData = [
  { 
    id: 1, 
    title: 'E-commerce Platform', 
    description: 'Task-management-system',
    link: 'https://github.com/mashirolang/task-management-system'
  },
  { 
    id: 2, 
    title: 'Portfolio V1', 
    description: 'HTML, CSS, JavaScript.',
    link: 'https://github.com/' 
  },
   
  
];

const ProjectCard = ({ title, description, link }) => (
  <div className="project-card">
    <h3>{title}</h3>
    <p>{description}</p>

    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
    >
      View Project →
    </a>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="projects-section container">
      <h2>Projects</h2>

      <div className="project-grid">
        {projectData.map(project => (
          <ProjectCard 
            key={project.id}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>

    </section>
  );
};

export default Projects;
