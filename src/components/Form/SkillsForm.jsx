import { useContext, useState } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/SkillsForm.css';

export default function SkillsForm() {
  const { resume, addSkill, removeSkill } = useContext(ResumeContext);
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addSkill(newSkill);
      setNewSkill('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="form-card">
      <h2>Skills</h2>

      <div className="form-group">
        <label htmlFor="skill-input">Add a Skill</label>
        <div className="skill-input-group">
          <input
            type="text"
            id="skill-input"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., JavaScript, React, Node.js"
          />
          <button type="button" onClick={handleAddSkill} className="text-action-button">
            + Add
          </button>
        </div>
      </div>

      {resume.skills.length > 0 && (
        <div className="skills-container">
          <h4>Your Skills</h4>
          <div className="skills-list">
            {resume.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="text-action-button text-action-danger"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
