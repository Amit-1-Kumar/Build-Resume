import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/PersonalInfo.css';

export default function PersonalInfo() {
  const { resume, updateResume } = useContext(ResumeContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateResume({
      personal: {
        ...resume.personal,
        [name]: value,
      },
    });
  };

  return (
    <div className="form-card">
      <h2>Personal Information</h2>

      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={resume.personal.name}
          onChange={handleChange}
          placeholder="John Doe"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={resume.personal.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={resume.personal.phone}
            onChange={handleChange}
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="portfolio">Portfolio</label>
        <input
          type="url"
          id="portfolio"
          name="portfolio"
          value={resume.personal.portfolio}
          onChange={handleChange}
          placeholder="https://yourportfolio.com"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="github">GitHub (username)</label>
          <input
            type="text"
            id="github"
            name="github"
            value={resume.personal.github}
            onChange={handleChange}
            placeholder="your-github-username"
          />
        </div>
        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn (profile URL or id)</label>
          <input
            type="text"
            id="linkedin"
            name="linkedin"
            value={resume.personal.linkedin}
            onChange={handleChange}
            placeholder="https://www.linkedin.com/in/your-id or your-id"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="summary">Professional Summary</label>
        <textarea
          id="summary"
          name="summary"
          value={resume.personal.summary}
          onChange={handleChange}
          placeholder="Write a brief summary of your professional background..."
          rows="4"
        />
      </div>
    </div>
  );
}
