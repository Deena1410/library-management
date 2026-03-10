import React, { useEffect, useRef } from 'react';
import { useLibrary } from '../context/LibraryContext';
import Card from '../components/common/Card';
import { FaBook, FaLayerGroup, FaHandHoldingHeart, FaExclamationTriangle, FaUsers } from 'react-icons/fa';
import Chart from 'chart.js/auto';

const DashboardPage = () => {
  const { books, students, borrowedItems } = useLibrary();
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const totalBooks = books.length;
  const totalBookCopies = books.reduce((sum, b) => sum + b.quantity, 0);
  const currentlyBorrowed = borrowedItems.filter(i => !i.returned).length;
  const totalStudents = students.length;
  const today = new Date().toISOString().split('T')[0];
  const overdueBooksCount = borrowedItems.filter(i => !i.returned && i.dueDate < today).length;

  // Prepare data for quick stats chart (books per genre)
  const genreCounts = books.reduce((acc, book) => {
    acc[book.genre] = (acc[book.genre] || 0) + 1;
    return acc;
  }, {});

  useEffect(() => {
    if (chartRef.current) {
      // Destroy previous chart instance if it exists
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: Object.keys(genreCounts),
          datasets: [{
            label: 'Books per Genre',
            data: Object.values(genreCounts),
            backgroundColor: [
              'rgba(255, 99, 132, 0.7)',
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 206, 86, 0.7)',
              'rgba(75, 192, 192, 0.7)',
              'rgba(153, 102, 255, 0.7)',
              'rgba(255, 159, 64, 0.7)',
            ],
            borderColor: [
              'rgba(255, 99, 132, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
            ],
            borderWidth: 1,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
          plugins: { legend: { display: false }, title: { display: true, text: 'Number of Book Titles by Genre' } }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [genreCounts]);

  return (
    <div className="content-section" data-aos="fade-up">
      <h2><i className="fas fa-tachometer-alt me-2"></i>Dashboard Overview</h2>
      <div className="row g-4">
        <div className="col-xl-3 col-lg-6 col-md-6">
          <Card title="Total Book Titles" value={totalBooks} icon={<FaBook />} bgClass="bg-primary-custom" />
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <Card title="Total Book Copies" value={totalBookCopies} icon={<FaLayerGroup />} bgClass="bg-success-custom" />
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <Card title="Books Borrowed" value={currentlyBorrowed} icon={<FaHandHoldingHeart />} bgClass="bg-info-custom" textClass="text-dark" />
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <Card title="Overdue Books" value={overdueBooksCount} icon={<FaExclamationTriangle />} bgClass="bg-danger-custom" />
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6">
          <Card title="Registered Students" value={totalStudents} icon={<FaUsers />} bgClass="bg-warning-custom" textClass="text-dark" />
        </div>
      </div>
      <div className="content-section mt-4" data-aos="fade-up" data-aos-delay="100">
        <h2><i className="fas fa-chart-line me-2"></i>Quick Stats</h2>
        <div className="row">
          <div className="col-lg-12">
            <canvas ref={chartRef} id="quickStatsChart" style={{ maxHeight: '300px' }}></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;