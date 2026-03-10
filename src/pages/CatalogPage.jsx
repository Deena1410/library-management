import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import Table from '../components/common/Table';
import Swal from 'sweetalert2';
import { FaEye, FaEdit, FaTrash, FaHandHoldingHeart } from 'react-icons/fa';

const CatalogPage = () => {
  const { books, deleteBook } = useLibrary();
  const navigate = useNavigate();

  const handleView = (book) => {
    Swal.fire({
      title: `<i class="fas fa-book-open me-2"></i> ${book.title}`,
      html: `<div class="text-start">
        <p class="mb-1"><strong>Author:</strong> ${book.author}</p>
        <p class="mb-1"><strong>ISBN:</strong> ${book.isbn}</p>
        <p class="mb-1"><strong>Genre:</strong> ${book.genre}</p>
        <p class="mb-1"><strong>Published:</strong> ${book.publishedDate ? new Date(book.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}</p>
        <p class="mb-1"><strong>Total:</strong> ${book.quantity}</p>
        <p class="mb-1"><strong>Available:</strong> ${book.available}</p>
        <hr>
        <img src="${book.cover}" alt="${book.title}" class="img-fluid rounded mx-auto d-block" style="max-height: 250px;" onerror="this.onerror=null;this.src='https://placehold.co/200x300/ccc/fff?text=N/A';">
      </div>`,
      icon: 'info',
      confirmButtonText: 'Close',
      confirmButtonColor: '#0d6efd',
      width: '500px'
    });
  };

  const handleEdit = (book) => {
    navigate(`/edit-book/${book.id}`);
  };

  const handleDelete = (book) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteBook(book.id);
        Swal.fire('Deleted!', 'The book has been deleted.', 'success');
      }
    });
  };

  const handleBorrow = (book) => {
    navigate('/borrow', { state: { preselectedBookId: book.id } });
  };

  const columns = [
    { accessor: 'title', label: 'Title' },
    { accessor: 'author', label: 'Author' },
    { accessor: 'isbn', label: 'ISBN' },
    { accessor: 'genre', label: 'Genre' },
    { accessor: 'quantity', label: 'Total' },
    {
      accessor: 'available',
      label: 'Available',
      render: (row) => (
        <span className={`badge bg-${row.available > 0 ? 'success' : 'danger'}`}>
          {row.available > 0 ? row.available + ' Available' : 'Out of Stock'}
        </span>
      )
    }
  ];

  const actions = (book) => (
    <div className="d-flex">
      <button
        className={`btn btn-sm btn-primary ${book.available === 0 ? 'disabled' : ''}`}
        onClick={() => handleBorrow(book)}
        disabled={book.available === 0}
        title="Borrow"
      >
        <FaHandHoldingHeart />
      </button>
      <button className="btn btn-sm btn-info ms-1" onClick={() => handleView(book)} title="View">
        <FaEye />
      </button>
      <button className="btn btn-sm btn-warning ms-1" onClick={() => handleEdit(book)} title="Edit">
        <FaEdit />
      </button>
      <button className="btn btn-sm btn-danger ms-1" onClick={() => handleDelete(book)} title="Delete">
        <FaTrash />
      </button>
    </div>
  );

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-book me-2"></i>Book Catalog</h2>
      <Table columns={columns} data={books} actions={actions} />
    </div>
  );
};

export default CatalogPage;