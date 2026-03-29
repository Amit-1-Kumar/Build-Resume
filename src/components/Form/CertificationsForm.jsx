import { useContext } from 'react';
import { ResumeContext } from '../../context/ResumeContext';
import '../styles/ExperienceForm.css';

export default function CertificationsForm() {
  const { resume, addCertification, updateCertification, removeCertification } = useContext(ResumeContext);

  const handleAddCertification = () => {
    addCertification({
      name: '',
      issuer: '',
      year: '',
    });
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const certification = resume.certifications[index];

    updateCertification(index, {
      ...certification,
      [name]: value,
    });
  };

  return (
    <div className="form-card">
      <h2>Certifications</h2>

      {resume.certifications.map((certification, index) => (
        <div key={index} className="experience-entry">
          <div className="entry-header">
            <h4>Certification #{index + 1}</h4>
            <button
              type="button"
              onClick={() => removeCertification(index)}
              className="text-action-button text-action-danger"
            >
              Remove
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Certification Name</label>
              <input
                type="text"
                name="name"
                value={certification.name}
                onChange={(e) => handleChange(index, e)}
                placeholder="AWS Certified Cloud Practitioner"
              />
            </div>
            <div className="form-group">
              <label>Issuer</label>
              <input
                type="text"
                name="issuer"
                value={certification.issuer}
                onChange={(e) => handleChange(index, e)}
                placeholder="Amazon Web Services"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Year</label>
            <input
              type="text"
              name="year"
              value={certification.year}
              onChange={(e) => handleChange(index, e)}
              placeholder="2025"
            />
          </div>
        </div>
      ))}

      <button type="button" onClick={handleAddCertification} className="text-action-button">
        + Add Certification
      </button>
    </div>
  );
}
