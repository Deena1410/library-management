import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import StudentForm from '../components/forms/StudentForm';

const StudentFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students } = useLibrary();

  const studentToEdit = id ? students.find(s => s.id === parseInt(id)) : null;

  // If editing and student not found, redirect to manage students
  if (id && !studentToEdit) {
    navigate('/manage-students');
    return null;
  }

  return (
    <div className="content-section" data-aos="fade-up">
      <h2>
        <i className={`fas ${id ? 'fa-user-edit' : 'fa-user-plus'} me-2`}></i>
        {id ? 'Edit Student Details' : 'Add New Student'}
      </h2>
      <StudentForm initialData={studentToEdit} isEdit={!!id} />
    </div>
  );
};

export default StudentFormPage;