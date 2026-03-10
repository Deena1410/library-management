import React from 'react';
import PropTypes from 'prop-types';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const GenrePieChart = ({ data }) => {
  const genres = Object.keys(data);
  const counts = Object.values(data);

  const chartData = {
    labels: genres,
    datasets: [
      {
        data: counts,
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(199, 199, 199, 0.8)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Book Titles by Genre' },
    },
  };

  return <Pie data={chartData} options={options} />;
};

GenrePieChart.propTypes = {
  data: PropTypes.object.isRequired, // e.g., { Fiction: 5, Classic: 3 }
};

export default GenrePieChart;