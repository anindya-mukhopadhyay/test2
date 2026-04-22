import React, { useState } from 'react';

const StudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    physics: '',
    chemistry: '',
    maths: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.studentId.trim()) newErrors.studentId = 'Student ID is required';
    
    const subjects = ['physics', 'chemistry', 'maths'];
    subjects.forEach(subject => {
      const mark = parseFloat(formData[subject]);
      if (isNaN(mark) || mark < 0 || mark > 100) {
        newErrors[subject] = 'Marks must be between 0 and 100';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        await onAddStudent({
          name: formData.name,
          studentId: formData.studentId,
          physics: parseFloat(formData.physics),
          chemistry: parseFloat(formData.chemistry),
          maths: parseFloat(formData.maths)
        });
        setFormData({ name: '', studentId: '', physics: '', chemistry: '', maths: '' });
        setErrors({});
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-card fade-in">
      <h2 className="title-gradient" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Add Student Record</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            disabled={isSubmitting}
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <small style={{ color: 'var(--danger)' }}>{errors.name}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="studentId">Student ID</label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            placeholder="STU-12345"
            disabled={isSubmitting}
            value={formData.studentId}
            onChange={handleChange}
          />
          {errors.studentId && <small style={{ color: 'var(--danger)' }}>{errors.studentId}</small>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="physics">Physics</label>
            <input
              id="physics"
              name="physics"
              type="number"
              placeholder="0-100"
              disabled={isSubmitting}
              value={formData.physics}
              onChange={handleChange}
            />
            {errors.physics && <small style={{ color: 'var(--danger)', fontSize: '0.7rem' }}>{errors.physics}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="chemistry">Chemistry</label>
            <input
              id="chemistry"
              name="chemistry"
              type="number"
              placeholder="0-100"
              disabled={isSubmitting}
              value={formData.chemistry}
              onChange={handleChange}
            />
            {errors.chemistry && <small style={{ color: 'var(--danger)', fontSize: '0.7rem' }}>{errors.chemistry}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="maths">Mathematics</label>
            <input
              id="maths"
              name="maths"
              type="number"
              placeholder="0-100"
              disabled={isSubmitting}
              value={formData.maths}
              onChange={handleChange}
            />
            {errors.maths && <small style={{ color: 'var(--danger)', fontSize: '0.7rem' }}>{errors.maths}</small>}
          </div>
        </div>

        <button type="submit" className="primary-btn" disabled={isSubmitting} style={{ marginTop: '1rem' }}>
          {isSubmitting ? 'Adding Record...' : 'Add Record'}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
