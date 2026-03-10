import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ title, value, icon, bgClass, textClass = 'text-white' }) => {
  return (
    <div className={`card dashboard-card ${bgClass} ${textClass} h-100`}>
      <div className="card-body d-flex align-items-center justify-content-between">
        <div>
          <h5 className="card-title">{title}</h5>
          <p className="card-text fs-2 fw-bold">{value}</p>
        </div>
        <div className="card-icon fs-1 opacity-75">
          {icon}
        </div>
      </div>
    </div>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.element.isRequired,
  bgClass: PropTypes.string.isRequired,
  textClass: PropTypes.string,
};

export default Card;