import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/ExperienceForm.css';

export default function ExperienceForm() {
  const { resume, addExperience, updateExperience, removeExperience } = useContext(ResumeContext);

  const handleAddExperience = () => {
    addExperience({
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    });
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const experience = resume.experience[index];

    updateExperience(index, {
      ...experience,
      [name]: value,
    });
  };

  return (
    <div className="form-card">
      <h2>Professional Experience</h2>

      {resume.experience.map((exp, index) => (
        <div key={index} className="experience-entry">
          <div className="entry-header">
            <h4>Experience #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeExperience(index)}
              className="text-action-button text-action-danger"
            >
              Remove
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={exp.company}
                onChange={(e) => handleChange(index, e)}
                placeholder="Company Name"
              />
            </div>
            <div className="form-group">
              <label>Position</label>
              <input
                type="text"
                name="position"
                value={exp.position}
                onChange={(e) => handleChange(index, e)}
                placeholder="Job Title"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="text"
                name="startDate"
                value={exp.startDate}
                onChange={(e) => handleChange(index, e)}
                placeholder="Jan 2022"
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="text"
                name="endDate"
                value={exp.endDate}
                onChange={(e) => handleChange(index, e)}
                placeholder="Present"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Job Description</label>
            <textarea
              name="description"
              value={exp.description}
              onChange={(e) => handleChange(index, e)}
              placeholder={"Developed a React dashboard improving load time by 30%\nImplemented reusable UI components reducing delivery time by 20%\nOptimized API calls supporting 10k+ monthly users"}
              rows="4"
            />
          </div>
        </div>
      ))}

      <button type="button" onClick={handleAddExperience} className="text-action-button">
        + Add Experience
      </button>
    </div>
  );
}
