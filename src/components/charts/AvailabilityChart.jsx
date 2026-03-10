import React from 'react';
import PropTypes from 'prop-types';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const AvailabilityChart = ({ available, borrowed }) => {
  const chartData = {
    labels: ['Available Copies', 'Borrowed Copies'],
    datasets: [
      {
        data: [available, borrowed],
        backgroundColor: ['rgba(75, 192, 192, 0.8)', 'rgba(255, 159, 64, 0.8)'],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Overall Book Availability' },
    },
  };

  return <Doughnut data={chartData} options={options} />;
};

AvailabilityChart.propTypes = {
  available: PropTypes.number.isRequired,
  borrowed: PropTypes.number.isRequired,
};

export default AvailabilityChart;