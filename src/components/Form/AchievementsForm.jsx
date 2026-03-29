import { useContext, useState } from 'react';
import { ResumeContext } from '../../context/ResumeContext';

export default function AchievementsForm() {
  const { resume, addAchievement, removeAchievement } = useContext(ResumeContext);
  const [newAchievement, setNewAchievement] = useState('');

  const handleAddAchievement = () => {
    if (newAchievement.trim()) {
      addAchievement(newAchievement.trim());
      setNewAchievement('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddAchievement();
    }
  };

  return (
    <div className="form-card">
      <h2>Achievements</h2>

      <div className="form-group">
        <label htmlFor="achievement-input">Add an Achievement</label>
        <div className="skill-input-group">
          <input
            type="text"
            id="achievement-input"
            value={newAchievement}
            onChange={(e) => setNewAchievement(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., Won 1st place in a national hackathon"
          />
          <button type="button" onClick={handleAddAchievement} className="text-action-button">
            + Add
          </button>
        </div>
      </div>

      {resume.achievements.length > 0 && (
        <div className="skills-container">
          <h4>Your Achievements</h4>
          <div className="skills-list" style={{ display: 'block' }}>
            {resume.achievements.map((achievement, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '0.75rem 0',
                  borderBottom: index === resume.achievements.length - 1 ? 'none' : '1px solid #e5e7eb',
                }}
              >
                <span style={{ color: '#333', lineHeight: 1.6 }}>{achievement}</span>
                <button
                  type="button"
                  onClick={() => removeAchievement(index)}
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
