import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaHistory } from 'react-icons/fa';

const StudentRecordsPage = () => {
  const { students, borrowedItems, books } = useLibrary();

  const viewHistory = (student) => {
    const history = borrowedItems.filter(item => item.studentId === student.id);
    let historyHtml = '<p class="text-muted">No borrow history for this student.</p>';
    if (history.length > 0) {
      historyHtml = `<ul class="list-group list-group-flush">${history.map(item => {
        const book = books.find(b => b.id === item.bookId);
        const status = item.returned ? `Returned ${new Date(item.returnDate).toLocaleDateString()}` : 'Pending';
        const statusClass = item.returned ? 'success' : 'warning text-dark';
        return `<li class="list-group-item d-flex justify-content-between align-items-center">
          <div><strong>${book ? book.title : 'Unknown Book'}</strong><br>
          <small class="text-muted">Borrowed: ${new Date(item.borrowDate).toLocaleDateString()} | Due: ${new Date(item.dueDate).toLocaleDateString()}</small></div>
          <span class="badge bg-${statusClass}">${status}</span>
        </li>`;
      }).join('')}</ul>`;
    }
    Swal.fire({
      title: `<i class="fas fa-user-graduate me-2"></i> History for ${student.name}`,
      html: `<div class="text-start">${historyHtml}</div>`,
      icon: 'info',
      confirmButtonText: 'Close',
      width: '600px'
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
    <button
      className="btn btn-sm btn-info"
      onClick={() => viewHistory(student)}
      title="View Borrow History"
    >
      <FaHistory className="me-1" /> History
    </button>
  );

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-users me-2"></i>Student Records</h2>
      <Table columns={columns} data={students} actions={actions} />
    </div>
  );
};

export default StudentRecordsPage;