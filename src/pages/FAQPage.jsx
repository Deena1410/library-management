import React from 'react';

const FAQPage = () => {
  const faqs = [
    { q: "How do I search for a book?", a: "Navigate to the 'Book Catalog' section. Use the search bar to find books by title, author, ISBN, or genre. Click column headers to sort." },
    { q: "How do I borrow a book?", a: "Go to 'Borrow Book', select student and book, set return date, and confirm. Or, use the 'Borrow' button in the 'Book Catalog'." },
    { q: "What is the late return policy?", a: "A late fee (e.g., $1.00/day) applies for overdue books. Check 'Late Returns' for details." },
    { q: "How to view my borrow history?", a: "Librarians can view student history in 'Student Records' or 'Manage Students'. A student portal is planned." },
    { q: "Adding new books (admin)?", a: "Use 'Add New Book', fill details, and save. Ensure ISBN and quantity are correct." },
    { q: "Damaged or lost books?", a: "Report to library staff immediately. A replacement fee may apply as per policy." }
  ];

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-question-circle me-2"></i>FAQ & Help Center</h2>
      {faqs.map((faq, index) => (
        <div
          className="faq-item"
          key={index}
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          <div className="faq-question">
            <i className="fas fa-question-circle text-primary me-2"></i>
            {faq.q}
          </div>
          <div className="faq-answer">{faq.a}</div>
        </div>
      ))}
    </div>
  );
};

export default FAQPage;