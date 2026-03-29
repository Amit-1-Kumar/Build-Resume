import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/ExperienceForm.css';

export default function ProjectsForm() {
  const { resume, addProject, updateProject, removeProject } = useContext(ResumeContext);

  const handleAddProject = () => {
    addProject({
      name: '',
      technologies: '',
      link: '',
      description: '',
    });
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const project = resume.projects[index];

    updateProject(index, {
      ...project,
      [name]: value,
    });
  };

  return (
    <div className="form-card">
      <h2>Projects</h2>
      <p className="form-helper-text">Add atleast two Projects for better ATS score.</p>

      {resume.projects.map((project, index) => (
        <div key={index} className="experience-entry">
          <div className="entry-header">
            <h4>Project #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeProject(index)}
              className="text-action-button text-action-danger"
            >
              Remove
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                name="name"
                value={project.name}
                onChange={(e) => handleChange(index, e)}
                placeholder="Resume Builder"
              />
            </div>
            <div className="form-group">
              <label>Technologies</label>
              <input
                type="text"
                name="technologies"
                value={project.technologies}
                onChange={(e) => handleChange(index, e)}
                placeholder="React, Vite, CSS"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Project Link</label>
            <input
              type="text"
              name="link"
              value={project.link}
              onChange={(e) => handleChange(index, e)}
              placeholder="github.com/username/project"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={project.description}
              onChange={(e) => handleChange(index, e)}
              placeholder="Describe the project, features, and impact..."
              rows="3"
            />
          </div>
        </div>
      ))}

      <button type="button" onClick={handleAddProject} className="text-action-button">
        + Add Project
      </button>
    </div>
  );
}
