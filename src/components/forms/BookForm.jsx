import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Flatpickr from 'react-flatpickr';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '../../context/LibraryContext';

const BookForm = ({ initialData, isEdit }) => {
  const navigate = useNavigate();
  const { addBook, updateBook } = useLibrary();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    quantity: 1,
    publishedDate: '',
    cover: '',
    available: 1,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        available: initialData.available ?? initialData.quantity,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear error for this field when user types
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const handleQuantityChange = (e) => {
    const qty = parseInt(e.target.value) || 0;
    setFormData((prev) => {
      const currentlyBorrowed = prev.quantity - prev.available;
      const newAvailable = isEdit ? Math.max(0, qty - currentlyBorrowed) : qty;
      return { ...prev, quantity: qty, available: newAvailable };
    });
  };

  const validate = () => {
    const newErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required.';
    }

    // Author validation
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required.';
    }

    // ISBN validation – strip non-digits and check length
    const isbnDigits = formData.isbn.replace(/\D/g, '');
    if (!isbnDigits) {
      newErrors.isbn = 'ISBN is required.';
    } else if (isbnDigits.length !== 10 && isbnDigits.length !== 13) {
      newErrors.isbn = 'ISBN must be exactly 10 or 13 digits (after removing hyphens/spaces).';
    }

    // Genre validation
    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required.';
    }

    // Quantity validation
    if (formData.quantity < 1) {
      newErrors.quantity = 'Quantity must be at least 1.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Clean ISBN: store only digits
    const cleanIsbn = formData.isbn.replace(/\D/g, '');

    const bookData = {
      ...formData,
      isbn: cleanIsbn,
      cover: formData.cover || `https://placehold.co/150x220/6c757d/white?text=${formData.title.substring(0, 10).replace(/\s+/g, '+')}`,
    };

    if (isEdit && initialData?.id) {
      updateBook(initialData.id, bookData);
    } else {
      addBook(bookData);
    }
    navigate('/catalog');
  };

  return (
    <form id="addBookForm" className="needs-validation" noValidate onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="title" className="form-label">
            Title <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
            id="title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <div className="invalid-feedback d-block">{errors.title}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="author" className="form-label">
            Author <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.author ? 'is-invalid' : ''}`}
            id="author"
            value={formData.author}
            onChange={handleChange}
          />
          {errors.author && <div className="invalid-feedback d-block">{errors.author}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="isbn" className="form-label">
            ISBN <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.isbn ? 'is-invalid' : ''}`}
            id="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="e.g. 978-3-16-148410-0"
          />
          {errors.isbn && <div className="invalid-feedback d-block">{errors.isbn}</div>}
          <small className="form-text text-muted">
            Hyphens and spaces are ignored. Must be 10 or 13 digits.
          </small>
        </div>

        <div className="col-md-6">
          <label htmlFor="genre" className="form-label">
            Genre <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.genre ? 'is-invalid' : ''}`}
            id="genre"
            value={formData.genre}
            onChange={handleChange}
          />
          {errors.genre && <div className="invalid-feedback d-block">{errors.genre}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="quantity" className="form-label">
            Quantity <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
            id="quantity"
            value={formData.quantity}
            onChange={handleQuantityChange}
            min="1"
          />
          {errors.quantity && <div className="invalid-feedback d-block">{errors.quantity}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="publishedDate" className="form-label">Published Date</label>
          <Flatpickr
            className="form-control"
            id="publishedDate"
            value={formData.publishedDate}
            onChange={([date]) =>
              setFormData((prev) => ({
                ...prev,
                publishedDate: date ? date.toISOString().split('T')[0] : '',
              }))
            }
            options={{ dateFormat: 'Y-m-d', altInput: true, altFormat: 'F j, Y' }}
          />
        </div>

        <div className="col-md-4">
          <label htmlFor="available" className="form-label">Available</label>
          <input
            type="number"
            className="form-control"
            id="available"
            value={formData.available}
            readOnly
          />
        </div>

        <div className="col-md-12">
          <label htmlFor="cover" className="form-label">Cover URL</label>
          <input
            type="url"
            className="form-control"
            id="cover"
            value={formData.cover}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="mt-4">
        <button type="submit" className="btn btn-primary me-2">
          <i className="fas fa-save me-1"></i> {isEdit ? 'Save Changes' : 'Add Book'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
          <i className="fas fa-times me-1"></i> Cancel
        </button>
      </div>
    </form>
  );
};

BookForm.propTypes = {
  initialData: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string,
    author: PropTypes.string,
    isbn: PropTypes.string,
    genre: PropTypes.string,
    quantity: PropTypes.number,
    publishedDate: PropTypes.string,
    cover: PropTypes.string,
    available: PropTypes.number,
  }),
  isEdit: PropTypes.bool,
};

export default BookForm;