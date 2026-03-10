import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaBell, FaCheck } from 'react-icons/fa';

const LateReturnsPage = () => {
  const { books, students, borrowedItems, returnBook } = useLibrary();

  const today = new Date();
  const overdueItems = borrowedItems.filter(item => !item.returned && new Date(item.dueDate) < today);

  const handleRemind = (student, bookTitle) => {
    Swal.fire({
      icon: 'info',
      title: 'Reminder Sent (Simulated)',
      text: `Reminder sent to ${student.name} for "${bookTitle}".`,
      timer: 2000
    });
  };

  const handleReturn = (borrow) => {
    const book = books.find(b => b.id === borrow.bookId);
    const dueDate = new Date(borrow.dueDate);
    const diffDays = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    const lateFee = (diffDays * 1).toFixed(2);

    Swal.fire({
      title: 'Confirm Return & Fine',
      text: `Mark "${book?.title}" returned? Fine: $${lateFee}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#28a745',
      confirmButtonText: 'Yes, process!'
    }).then((result) => {
      if (result.isConfirmed) {
        returnBook(borrow.id);
        Swal.fire({
          icon: 'success',
          title: 'Book Returned & Fine Processed!',
          text: `Fine of $${lateFee} processed.`,
          timer: 2000
        });
      }
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const data = overdueItems.map(item => {
    const book = books.find(b => b.id === item.bookId);
    const student = students.find(s => s.id === item.studentId);
    if (!book || !student) return null;
    const dueDate = new Date(item.dueDate);
    const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    const lateFee = (daysOverdue * 1).toFixed(2);

    return {
      id: item.id,
      bookTitle: book.title,
      studentName: student.name,
      dueDate: formatDate(item.dueDate),
      daysOverdue,
      lateFee: `$${lateFee}`,
      student,
      bookTitleStr: book.title,
      borrow: item
    };
  }).filter(Boolean);

  const columns = [
    { accessor: 'bookTitle', label: 'Book' },
    { accessor: 'studentName', label: 'Student' },
    { accessor: 'dueDate', label: 'Due Date' },
    { accessor: 'daysOverdue', label: 'Days Overdue' },
    { accessor: 'lateFee', label: 'Fine' }
  ];

  const actions = (row) => (
    <div className="d-flex">
      <button
        className="btn btn-sm btn-warning"
        onClick={() => handleRemind(row.student, row.bookTitleStr)}
        title="Send Reminder"
      >
        <FaBell />
      </button>
      <button
        className="btn btn-sm btn-success ms-1"
        onClick={() => handleReturn(row.borrow)}
        title="Process Return"
      >
        <FaCheck />
      </button>
    </div>
  );

  if (overdueItems.length === 0) {
    return (
      <div className="content-section" data-aos="fade-up">
        <h2><i className="fas fa-exclamation-triangle me-2"></i>Late Return Management</h2>
        <p className="text-center py-3">No late returns at the moment.</p>
      </div>
    );
  }

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-exclamation-triangle me-2"></i>Late Return Management</h2>
      <Table columns={columns} data={data} actions={actions} />
    </div>
  );
};

export default LateReturnsPage;