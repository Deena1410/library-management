import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaCheck } from 'react-icons/fa';

const IssuedBooksPage = () => {
  const { books, students, borrowedItems, returnBook } = useLibrary();

  const issuedItems = borrowedItems.filter(item => !item.returned);

  const handleReturn = (borrow) => {
    const book = books.find(b => b.id === borrow.bookId);
    Swal.fire({
      title: 'Confirm Return',
      text: `Mark "${book?.title}" as returned?`,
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
          text: 'Marked as returned.',
          timer: 2000
        });
      }
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const data = issuedItems.map(item => {
    const book = books.find(b => b.id === item.bookId);
    const student = students.find(s => s.id === item.studentId);
    if (!book || !student) return null;
    const today = new Date();
    const dueDate = new Date(item.dueDate);
    const isOverdue = today > dueDate;

    return {
      id: item.id,
      bookTitle: book.title,
      studentName: student.name,
      borrowDate: formatDate(item.borrowDate),
      dueDate: formatDate(item.dueDate),
      status: isOverdue ? 'Overdue' : 'Issued',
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
        <span className={`badge bg-${row.status === 'Overdue' ? 'danger' : 'primary'}`}>
          {row.status}
        </span>
      )
    }
  ];

  const actions = (row) => (
    <button
      className="btn btn-sm btn-success"
      onClick={() => handleReturn(row.borrow)}
      title="Mark Returned"
    >
      <FaCheck className="me-1" /> Return
    </button>
  );

  if (issuedItems.length === 0) {
    return (
      <div className="content-section" data-aos="fade-up">
        <h2><i className="fas fa-tasks me-2"></i>Currently Issued Books</h2>
        <p className="text-center py-3">No books are currently issued.</p>
      </div>
    );
  }

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-tasks me-2"></i>Currently Issued Books</h2>
      <Table columns={columns} data={data} actions={actions} />
    </div>
  );
};

export default IssuedBooksPage;