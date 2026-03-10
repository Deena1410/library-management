import React from 'react';
import PropTypes from 'prop-types';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const MonthlyBorrowsChart = ({ data }) => {
  const months = data.map((item) => item.month);
  const borrows = data.map((item) => item.count);

  const chartData = {
    labels: months,
    datasets: [
      {
        label: 'Books Borrowed',
        data: borrows,
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } },
    plugins: {
      legend: { display: true, position: 'top' },
      title: { display: true, text: 'Monthly Borrowing Trend' },
    },
  };

  return <Line data={chartData} options={options} />;
};

MonthlyBorrowsChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      month: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default MonthlyBorrowsChart;