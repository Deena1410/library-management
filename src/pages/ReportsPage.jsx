import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import GenrePieChart from '../components/charts/GenrePieChart';
import MonthlyBorrowsChart from '../components/charts/MonthlyBorrowsChart';
import AvailabilityChart from '../components/charts/AvailabilityChart';

const ReportsPage = () => {
  const { books, borrowedItems } = useLibrary();

  // Data for GenrePieChart
  const genreCounts = books.reduce((acc, book) => {
    acc[book.genre] = (acc[book.genre] || 0) + 1;
    return acc;
  }, {});

  // Sample monthly data (in real app, derive from borrowedItems)
  const monthlyData = [
    { month: 'Jan', count: 12 },
    { month: 'Feb', count: 19 },
    { month: 'Mar', count: 3 },
    { month: 'Apr', count: 5 },
    { month: 'May', count: 2 },
    { month: 'Jun', count: 3 },
    { month: 'Jul', count: 15 },
    { month: 'Aug', count: 8 },
    { month: 'Sep', count: 10 },
    { month: 'Oct', count: 6 },
    { month: 'Nov', count: 9 },
    { month: 'Dec', count: 11 },
  ];

  const totalCopies = books.reduce((sum, book) => sum + book.quantity, 0);
  const totalAvailable = books.reduce((sum, book) => sum + book.available, 0);
  const totalBorrowed = totalCopies - totalAvailable;

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-chart-bar me-2"></i>Reports & Statistics</h2>
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card h-100">
            <div className="card-header">Books by Genre</div>
            <div className="card-body">
              <div style={{ height: '350px' }}>
                <GenrePieChart data={genreCounts} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card h-100">
            <div className="card-header">Monthly Borrows (Sample)</div>
            <div className="card-body">
              <div style={{ height: '350px' }}>
                <MonthlyBorrowsChart data={monthlyData} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row g-4 mt-3">
        <div className="col-lg-12">
          <div className="card h-100">
            <div className="card-header">Book Availability</div>
            <div className="card-body">
              <div style={{ height: '350px' }}>
                <AvailabilityChart available={totalAvailable} borrowed={totalBorrowed} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;