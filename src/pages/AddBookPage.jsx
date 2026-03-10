import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import BookForm from '../components/forms/BookForm';

const AddBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books } = useLibrary();

  const bookToEdit = id ? books.find(b => b.id === parseInt(id)) : null;

  // If editing and book not found, redirect to catalog
  if (id && !bookToEdit) {
    navigate('/catalog');
    return null;
  }

  return (
    <div className="content-section" data-aos="fade-up">
      <h2>
        <i className={`fas ${id ? 'fa-edit' : 'fa-plus-circle'} me-2`}></i>
        {id ? 'Edit Book Details' : 'Add New Book'}
      </h2>
      <BookForm initialData={bookToEdit} isEdit={!!id} />
    </div>
  );
};

export default AddBookPage;