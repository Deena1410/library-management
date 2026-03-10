import React, { createContext, useState, useContext, useEffect } from 'react';
import { generateId } from '../utils/generateId';

const LibraryContext = createContext();

const initialBooks = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "9780743273565", genre: "Classic", quantity: 5, available: 3, cover: "https://placehold.co/150x220/007bff/white?text=Gatsby", publishedDate: "1925-04-10" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "9780061120084", genre: "Fiction", quantity: 3, available: 1, cover: "https://placehold.co/150x220/28a745/white?text=Mockingbird", publishedDate: "1960-07-11" },
  { id: 3, title: "1984", author: "George Orwell", isbn: "9780451524935", genre: "Dystopian", quantity: 7, available: 7, cover: "https://placehold.co/150x220/ffc107/black?text=1984", publishedDate: "1949-06-08" },
  { id: 4, title: "Pride and Prejudice", author: "Jane Austen", isbn: "9780141439518", genre: "Romance", quantity: 4, available: 2, cover: "https://placehold.co/150x220/dc3545/white?text=Pride+Prejudice", publishedDate: "1813-01-28" },
  { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", isbn: "9780547928227", genre: "Fantasy", quantity: 6, available: 6, cover: "https://placehold.co/150x220/17a2b8/white?text=Hobbit", publishedDate: "1937-09-21" },
];

const initialStudents = [
  { id: 101, name: "Alice Smith", email: "alice@example.com", grade: "10A", borrowedBooksCount: 0 },
  { id: 102, name: "Bob Johnson", email: "bob@example.com", grade: "9B", borrowedBooksCount: 0 },
  { id: 103, name: "Charlie Brown", email: "charlie@example.com", grade: "11C", borrowedBooksCount: 0 },
  { id: 104, name: "Diana Prince", email: "diana@example.com", grade: "10A", borrowedBooksCount: 0 }
];

const initialBorrowedItems = [];

export const LibraryProvider = ({ children }) => {
  const [books, setBooks] = useState(initialBooks);
  const [students, setStudents] = useState(initialStudents);
  const [borrowedItems, setBorrowedItems] = useState(initialBorrowedItems);

  // Update student borrowed counts whenever borrowedItems change
  useEffect(() => {
    setStudents(prevStudents =>
      prevStudents.map(student => ({
        ...student,
        borrowedBooksCount: borrowedItems.filter(item => item.studentId === student.id && !item.returned).length
      }))
    );
  }, [borrowedItems]);

  // Book CRUD
  const addBook = (book) => {
    const newBook = { ...book, id: generateId(books) };
    setBooks([...books, newBook]);
  };

  const updateBook = (id, updatedBook) => {
    setBooks(books.map(b => b.id === id ? { ...b, ...updatedBook } : b));
  };

  const deleteBook = (id) => {
    setBooks(books.filter(b => b.id !== id));
  };

  // Student CRUD
  const addStudent = (student) => {
    const newStudent = { ...student, id: generateId(students), borrowedBooksCount: 0 };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  // Borrow / Return
  const borrowBook = (studentId, bookId, dueDate) => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.available <= 0) return false;

    const newBorrow = {
      id: generateId(borrowedItems),
      bookId,
      studentId,
      borrowDate: new Date().toISOString().split('T')[0],
      dueDate,
      returned: false,
      returnDate: null,
    };
    setBorrowedItems([...borrowedItems, newBorrow]);
    setBooks(books.map(b => b.id === bookId ? { ...b, available: b.available - 1 } : b));
    return true;
  };

  const returnBook = (borrowId) => {
    const borrow = borrowedItems.find(b => b.id === borrowId);
    if (!borrow || borrow.returned) return false;

    setBorrowedItems(borrowedItems.map(b =>
      b.id === borrowId ? { ...b, returned: true, returnDate: new Date().toISOString().split('T')[0] } : b
    ));
    setBooks(books.map(b => b.id === borrow.bookId ? { ...b, available: b.available + 1 } : b));
    return true;
  };

  return (
    <LibraryContext.Provider value={{
      books,
      students,
      borrowedItems,
      addBook,
      updateBook,
      deleteBook,
      addStudent,
      updateStudent,
      deleteStudent,
      borrowBook,
      returnBook
    }}>
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => useContext(LibraryContext);