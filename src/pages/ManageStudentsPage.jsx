import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaUserEdit, FaUserTimes, FaUserPlus } from 'react-icons/fa';

const ManageStudentsPage = () => {
  const { students, borrowedItems, deleteStudent } = useLibrary();
  const navigate = useNavigate();

  const handleEdit = (student) => {
    navigate(`/edit-student/${student.id}`);
  };

  const handleDelete = (student) => {
    // Check if student has active borrows
    const hasActiveBorrows = borrowedItems.some(item => item.studentId === student.id && !item.returned);
    if (hasActiveBorrows) {
      Swal.fire({
        icon: 'error',
        title: 'Cannot Delete',
        text: `${student.name} has active borrowed books. Return books first.`
      });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${student.name}? This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      confirmButtonText: 'Yes, delete student'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteStudent(student.id);
        Swal.fire('Deleted!', `${student.name} has been removed.`, 'success');
      }
    });
  };

  const columns = [
    { accessor: 'id', label: 'ID' },
    { accessor: 'name', label: 'Name' },
    { accessor: 'email', label: 'Email' },
    { accessor: 'grade', label: 'Grade' },
    { accessor: 'borrowedBooksCount', label: 'Active Borrows' }
  ];

  const actions = (student) => (
    <div className="d-flex">
      <button
        className="btn btn-sm btn-warning"
        onClick={() => handleEdit(student)}
        title="Edit Student"
      >
        <FaUserEdit />
      </button>
      <button
        className="btn btn-sm btn-danger ms-1"
        onClick={() => handleDelete(student)}
        title="Delete Student"
      >
        <FaUserTimes />
      </button>
    </div>
  );

  return (
    <div className="content-section" data-aos="fade-up">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2><i className="fas fa-user-cog me-2"></i>Manage Students</h2>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/manage-students/new')}
        >
          <FaUserPlus className="me-2" /> Add New Student
        </button>
      </div>
      <Table columns={columns} data={students} actions={actions} />
    </div>
  );
};

export default ManageStudentsPage;