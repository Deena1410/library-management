import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaUndoAlt } from 'react-icons/fa';

const ReturnBookPage = () => {
  const { books, students, borrowedItems, returnBook } = useLibrary();

  const unreturnedItems = borrowedItems.filter(item => !item.returned);

  const handleReturn = (borrow) => {
    const book = books.find(b => b.id === borrow.bookId);
    const student = students.find(s => s.id === borrow.studentId);
    const today = new Date();
    const dueDate = new Date(borrow.dueDate);
    const isOverdue = today > dueDate;
    let lateFee = 0;
    if (isOverdue) {
      const diffDays = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
      lateFee = diffDays * 1; // $1/day
    }

    let confirmText = `Mark "${book?.title}" as returned?`;
    if (lateFee > 0) confirmText += ` Late fee of $${lateFee.toFixed(2)} applies.`;

    Swal.fire({
      title: 'Confirm Return',
      text: confirmText,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#28a745',
      confirmButtonText: 'Yes, return!'
    }).then((result) => {
      if (result.isConfirmed) {
        returnBook(borrow.id);
        Swal.fire({
          icon: 'success',
          title: 'Book Returned!',
          text: `Book marked as returned. ${lateFee > 0 ? 'Late fee processed.' : ''}`,
          timer: 2000
        });
      }
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const data = unreturnedItems.map(item => {
    const book = books.find(b => b.id === item.bookId);
    const student = students.find(s => s.id === item.studentId);
    if (!book || !student) return null;
    const today = new Date();
    const dueDate = new Date(item.dueDate);
    const isOverdue = today > dueDate;
    const diffDays = isOverdue ? Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24)) : 0;
    const lateFee = isOverdue ? (diffDays * 1).toFixed(2) : '0.00';

    return {
      id: item.id,
      bookTitle: book.title,
      studentName: student.name,
      borrowDate: formatDate(item.borrowDate),
      dueDate: formatDate(item.dueDate),
      status: isOverdue ? 'Overdue' : 'Pending',
      lateFee: isOverdue ? `$${lateFee}` : 'N/A',
      borrow: item
    };
  }).filter(Boolean);

  const columns = [
    { accessor: 'bookTitle', label: 'Book' },
    { accessor: 'studentName', label: 'Student' },
    { accessor: 'borrowDate', label: 'Borrowed' },
    { accessor: 'dueDate', label: 'Due' },
    {
      accessor: 'status',
      label: 'Status',
      render: (row) => (
        <span className={`badge bg-${row.status === 'Overdue' ? 'danger' : 'warning text-dark'}`}>
          {row.status}
        </span>
      )
    },
    { accessor: 'lateFee', label: 'Late Fee' }
  ];

  const actions = (row) => (
    <button
      className="btn btn-sm btn-success"
      onClick={() => handleReturn(row.borrow)}
    >
      <FaUndoAlt className="me-1" /> Return
    </button>
  );

  if (unreturnedItems.length === 0) {
    return (
      <div className="content-section" data-aos="fade-up">
        <h2><i className="fas fa-undo-alt me-2"></i>Return a Book</h2>
        <p className="text-center py-3">No books currently pending return.</p>
      </div>
    );
  }

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-undo-alt me-2"></i>Return a Book</h2>
      <Table columns={columns} data={data} actions={actions} />
    </div>
  );
};

export default ReturnBookPage;