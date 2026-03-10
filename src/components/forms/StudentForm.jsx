import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '../../context/LibraryContext';

const StudentForm = ({ initialData, isEdit }) => {
  const navigate = useNavigate();
  const { addStudent, updateStudent } = useLibrary();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        email: initialData.email,
        grade: initialData.grade || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    if (isEdit && initialData?.id) {
      updateStudent(initialData.id, formData);
    } else {
      addStudent(formData);
    }
    navigate('/manage-students');
  };

  return (
    <form id="addEditStudentForm" className="needs-validation" noValidate onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="name" className="form-label">
            Full Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <div className="invalid-feedback">Name is required.</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="email" className="form-label">
            Email <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <div className="invalid-feedback">Valid email is required.</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="grade" className="form-label">Grade/Class</label>
          <input
            type="text"
            className="form-control"
            id="grade"
            value={formData.grade}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="mt-4">
        <button type="submit" className="btn btn-primary me-2">
          <i className="fas fa-save me-1"></i> {isEdit ? 'Save Changes' : 'Add Student'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
          <i className="fas fa-times me-1"></i> Cancel
        </button>
      </div>
    </form>
  );
};

StudentForm.propTypes = {
  initialData: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    email: PropTypes.string,
    grade: PropTypes.string,
  }),
  isEdit: PropTypes.bool,
};

export default StudentForm;