import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/EducationForm.css';

export default function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } = useContext(ResumeContext);

  const handleAddEducation = () => {
    addEducation({
      school: '',
      degree: '',
      field: '',
      graduationYear: '',
      gpa: '',
    });
  };

  const handleChange = (index, event) => {
    const { name, value } = event.target;
    const education = resume.education[index];

    updateEducation(index, {
      ...education,
      [name]: value,
    });
  };

  return (
    <div className="form-card">
      <h2>Education</h2>

      <p className="form-helper-text">
        Add each school, degree, graduation year, and GPA/percentage you want shown on the resume preview.
      </p>

      {resume.education.length === 0 && (
        <p className="form-empty-state">
          No education added yet. Create your first entry to see it appear in the resume preview.
        </p>
      )}

      {resume.education.map((edu, index) => (
        <div key={index} className="education-entry">
          <div className="entry-header">
            <h4>Education #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="text-action-button text-action-danger"
            >
              Remove
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label style={{ color: '#000', fontWeight: 700 }}>School/University</label>
              <input
                type="text"
                name="school"
                value={edu.school}
                onChange={(e) => handleChange(index, e)}
                placeholder="University of Technology"
              />
            </div>

            <div className="form-group">
              <label>Degree</label>
              <input
                type="text"
                name="degree"
                value={edu.degree}
                onChange={(e) => handleChange(index, e)}
                placeholder="Bachelor of Science"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Field of Study</label>
              <input
                type="text"
                name="field"
                value={edu.field}
                onChange={(e) => handleChange(index, e)}
                placeholder="Computer Science"
              />
            </div>

            <div className="form-group">
              <label>Graduation Year</label>
              <input
                type="text"
                name="graduationYear"
                value={edu.graduationYear}
                onChange={(e) => handleChange(index, e)}
                placeholder="2023"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>GPA / Percentage</label>
              <input
                type="text"
                name="gpa"
                value={edu.gpa || ''}
                onChange={(e) => handleChange(index, e)}
                placeholder="3.8/4.0 or 85%"
              />
            </div>
          </div>
        </div>
      ))}

      <button type="button" onClick={handleAddEducation} className="text-action-button">
        + Add Education
      </button>
    </div>
  );
}
