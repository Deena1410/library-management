import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import Flatpickr from 'react-flatpickr';
import Swal from 'sweetalert2';

const BorrowBookPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { books, students, borrowBook } = useLibrary();
  const preselectedBookId = location.state?.preselectedBookId;

  const [formData, setFormData] = useState({
    studentId: '',
    bookId: preselectedBookId || '',
    returnDate: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    const success = borrowBook(
      parseInt(formData.studentId),
      parseInt(formData.bookId),
      formData.returnDate
    );

    if (success) {
      const student = students.find(s => s.id === parseInt(formData.studentId));
      const book = books.find(b => b.id === parseInt(formData.bookId));
      Swal.fire({
        icon: 'success',
        title: 'Book Borrowed!',
        text: `${book.title} issued to ${student.name}.`,
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/issued');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Borrow request failed. Book unavailable or student not found.',
      });
    }
  };

  const availableBooks = books.filter(b => b.available > 0);
  const studentOptions = students.map(s => (
    <option key={s.id} value={s.id}>{s.name} (ID: {s.id})</option>
  ));
  const bookOptions = availableBooks.map(b => (
    <option key={b.id} value={b.id}>{b.title} ({b.available} avail.)</option>
  ));

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-hand-holding-heart me-2"></i>Borrow a Book</h2>
      <form id="borrowBookForm" className="needs-validation" noValidate onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="studentId" className="form-label">Student <span className="text-danger">*</span></label>
          <select className="form-select" id="studentId" value={formData.studentId} onChange={handleChange} required>
            <option value="" disabled>Choose student...</option>
            {studentOptions}
          </select>
          <div className="invalid-feedback">Please select a student.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="bookId" className="form-label">Book <span className="text-danger">*</span></label>
          <select className="form-select" id="bookId" value={formData.bookId} onChange={handleChange} required>
            <option value="" disabled>Choose book...</option>
            {bookOptions}
          </select>
          <div className="invalid-feedback">Please select a book.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="returnDate" className="form-label">Return Date <span className="text-danger">*</span></label>
          <Flatpickr
            className="form-control"
            id="returnDate"
            value={formData.returnDate}
            onChange={([date]) => setFormData(prev => ({ ...prev, returnDate: date ? date.toISOString().split('T')[0] : '' }))}
            options={{ dateFormat: 'Y-m-d', altInput: true, altFormat: 'F j, Y', minDate: 'today' }}
            required
          />
          <div className="invalid-feedback">Please select a return date.</div>
        </div>
        <div className="mt-4">
          <button type="submit" className="btn btn-primary me-2"><i className="fas fa-check-circle me-1"></i> Borrow</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}><i className="fas fa-times me-1"></i> Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default BorrowBookPage;